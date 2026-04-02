require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/Product");
const Contact = require("./models/Contact");
const Order = require("./models/Order");
const Subscriber = require("./models/Subscriber");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

function parseCommaList(value) {
  if (!value) return [];
  return String(value)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// Check if MONGO_URI is properly set
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI not found in .env file");
  console.error("📝 Please create .env file with your MongoDB Atlas connection");
  console.error("📋 Copy from .env.example and update with your credentials");
  process.exit(1);
}

// Clean and validate MongoDB URI format
const mongoURI = process.env.MONGO_URI.toString().trim().replace(/[\r\n\s]/g, "");

if (!mongoURI.startsWith('mongodb://') && !mongoURI.startsWith('mongodb+srv://')) {
  console.error("❌ Invalid MONGO_URI format");
  console.error("🔗 Must start with 'mongodb://' or 'mongodb+srv://'");
  console.error("📝 Current value: [hidden]");
  console.error("🔧 Fix: Remove line breaks and extra spaces from .env file");
  process.exit(1);
}

// Middleware
const allowedOrigins = parseCommaList(process.env.CORS_ORIGIN);
app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : true
  })
);
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Shreya's Boutique Backend Running 🚀");
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});
// Add Product API
app.post("/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();

    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get All Products API
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message || "Database error" });
  }
});

// Contact form submission
app.post("/contact", async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email and message are required" });
    }
    const contact = new Contact({ name, email, phone, subject, message });
    await contact.save();
    res.status(201).json({ message: "Thank you! We'll get back to you soon.", success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Place order (checkout)
app.post("/orders", async (req, res) => {
  try {
    const { items, customer } = req.body;
    const paymentMethod = req.body.paymentMethod || "COD";
    if (!items?.length || !customer?.name || !customer?.email || !customer?.phone || !customer?.address || !customer?.city || !customer?.pincode) {
      return res.status(400).json({ message: "Items and full customer details are required" });
    }
    const subtotal = items.reduce((s, i) => s + (i.price || 0) * (i.quantity || 1), 0);
    const shipping = subtotal >= 5000 ? 0 : 99;
    const total = subtotal + shipping;
    const order = new Order({
      items: items.map((i) => ({
        productId: i._id,
        name: i.name,
        price: i.price,
        quantity: i.quantity || 1,
        image: i.image
      })),
      subtotal,
      shipping,
      total,
      paymentMethod,
      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
        state: customer.state || "",
        pincode: customer.pincode
      }
    });
    await order.save();

    // Send confirmation email (non-blocking for checkout)
    try {
      await sendOrderConfirmationEmail(order);
    } catch (emailErr) {
      console.log("Email send failed:", emailErr?.message || emailErr);
    }

    res.status(201).json({ orderId: order._id, orderNumber: order.orderNumber, success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Newsletter subscribe
app.post("/subscribe", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });
    await Subscriber.findOneAndUpdate(
      { email: email.toLowerCase() },
      { email: email.toLowerCase() },
      { upsert: true }
    );
    res.status(201).json({ message: "Subscribed successfully", success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Single Product by ID
app.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message || "Database error" });
  }
});

// Admin auth middleware
function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_PASSWORD;
  const provided = req.headers["x-admin-password"];

  if (!expected) {
    return res.status(500).json({ message: "Admin not configured. Set ADMIN_PASSWORD in backend/.env" });
  }

  if (!provided || provided !== expected) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  return next();
}

// Admin: list orders
app.get("/admin/orders", requireAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(200);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to load orders" });
  }
});

// Orders by orderNumber (useful for order success page)
app.get("/orders/order-number/:orderNumber", async (req, res) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message || "Database error" });
  }
});

async function sendOrderConfirmationEmail(order) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    EMAIL_FROM,
    ADMIN_EMAIL
  } = process.env;

  // If SMTP is not configured, skip email sending
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !EMAIL_FROM) {
    return;
  }

  const port = Number(SMTP_PORT || 587);
  // Gmail app passwords are often shown with spaces; nodemailer needs the raw value.
  const smtpPassClean = String(SMTP_PASS).replace(/\s+/g, "");

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: smtpPassClean },
    connectionTimeout: 20_000,
    greetingTimeout: 20_000,
    socketTimeout: 30_000
  });

  const itemsText = order.items
    .map((i) => `${i.quantity || 1}x ${i.name} - ₹${(i.price || 0).toLocaleString()}`)
    .join("\n");

  const itemsHtml = order.items
    .map(
      (i) => `
        <li>
          <strong>${i.quantity || 1}x</strong> ${i.name}
          <div style="color:#666">₹${(i.price || 0).toLocaleString()} each</div>
        </li>
      `
    )
    .join("");

  const paymentLine = order.paymentMethod ? String(order.paymentMethod) : "COD";
  const subject = `Shreyas Boutique: Order confirmed ${order.orderNumber}`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5;">
      <h2 style="color:#c47b5b;">Order confirmed</h2>
      <p>Hi ${order.customer?.name || "there"},</p>
      <p>Thank you for your purchase. Here are your order details:</p>
      <p><strong>Order Number:</strong> ${order.orderNumber}</p>
      <p><strong>Items:</strong></p>
      <ul>${itemsHtml}</ul>
      <p><strong>Subtotal:</strong> ₹${order.subtotal.toLocaleString()}</p>
      <p><strong>Shipping:</strong> ₹${order.shipping.toLocaleString()}</p>
      <p><strong>Total:</strong> ₹${order.total.toLocaleString()}</p>
      <p><strong>Payment:</strong> ${paymentLine}</p>
      <p style="margin-top:16px; color:#666;">If you have any questions, contact us at hello@shreyasboutique.com</p>
    </div>
  `;

  const text = `Hi ${order.customer?.name || "there"},
Order confirmed: ${order.orderNumber}

Items:
${itemsText}

Subtotal: ₹${order.subtotal.toLocaleString()}
Shipping: ₹${order.shipping.toLocaleString()}
Total: ₹${order.total.toLocaleString()}
Payment: ${paymentLine}

Thanks,
Shreyas Boutique`;

  const toCustomer = order.customer?.email;
  if (toCustomer) {
    await transporter.sendMail({
      from: EMAIL_FROM,
      to: toCustomer,
      subject,
      text,
      html
    });
  }

  // Optional: send also to admin
  if (ADMIN_EMAIL && ADMIN_EMAIL !== toCustomer) {
    await transporter.sendMail({
      from: EMAIL_FROM,
      to: ADMIN_EMAIL,
      subject: `New order: ${order.orderNumber}`,
      text,
      html
    });
  }
}

// MongoDB Atlas Connection
mongoose.connect(mongoURI)
.then(() => {
  console.log("✅ MongoDB Atlas Connected Successfully");
  console.log(`📍 Database: boutique`);
  console.log(`🌐 Connected to MongoDB Atlas`);
})
.catch(err => {
  console.error("❌ MongoDB Atlas Connection Error:");
  console.error("💥 Error Details:", err.message);
  
  if (err.message.includes('ECONNREFUSED') || err.message.includes('ENOTFOUND')) {
    console.error("🌐 Network Connection Issue:");
    console.error("🔧 Solutions:");
    console.error("   1. Check internet connection");
    console.error("   2. Verify Atlas cluster is running");
    console.error("   3. Check IP whitelist in Atlas settings");
    console.error("   4. Verify cluster name: project.mogfuju.mongodb.net");
  }
  
  if (err.name === 'MongooseServerSelectionError') {
    console.error("🔧 Check Atlas credentials and network access");
  }
  
  console.error("📋 Atlas Dashboard: https://cloud.mongodb.com");
  process.exit(1);
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// Trigger nodemon restart for .env update