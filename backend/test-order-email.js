const nodemailer = require("nodemailer");
require("dotenv").config();

async function sendOrderConfirmationEmail(order) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    EMAIL_FROM,
    ADMIN_EMAIL
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !EMAIL_FROM) {
    console.log("Missing config!");
    return;
  }

  const port = Number(SMTP_PORT || 587);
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
  console.log("Sending to customer:", toCustomer);
  if (toCustomer) {
    try {
      await transporter.sendMail({
        from: EMAIL_FROM,
        to: toCustomer,
        subject,
        text,
        html
      });
      console.log("Customer email sent successfully.");
    } catch (e) {
      console.error("Customer email failed:", e);
    }
  }

  console.log("Admin email config:", { ADMIN_EMAIL, toCustomer });
  if (ADMIN_EMAIL && ADMIN_EMAIL !== toCustomer) {
    try {
      await transporter.sendMail({
        from: EMAIL_FROM,
        to: ADMIN_EMAIL,
        subject: `New order: ${order.orderNumber}`,
        text,
        html
      });
      console.log("Admin email sent successfully.");
    } catch (e) {
      console.error("Admin email failed:", e);
    }
  }
}

const fakeOrder = {
  orderNumber: "SB12345",
  items: [{ name: "Saree", quantity: 1, price: 5000 }],
  subtotal: 5000,
  shipping: 0,
  total: 5000,
  paymentMethod: "COD",
  customer: {
    name: "Naveen",
    email: "shreyasboutique2026@gmail.com" // Sending to themselves for test
  }
};

sendOrderConfirmationEmail(fakeOrder);
