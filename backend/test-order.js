fetch("http://localhost:5000/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    items: [
      {
        _id: "6627f4d2a1b2c3d4e5f6g7h8", // fake id
        name: "Test Lehenga",
        price: 1500,
        quantity: 1,
        image: "test.jpg"
      }
    ],
    customer: {
      name: "Test User",
      email: "shreyasboutique2026@gmail.com",
      phone: "9999999999",
      address: "123 Test St",
      city: "Test City",
      state: "Test State",
      pincode: "123456"
    },
    paymentMethod: "COD"
  })
})
.then(res => res.json().then(data => ({ status: res.status, data })))
.then(({ status, data }) => {
  console.log("Order Creation Response:", status, data);
})
.catch(err => {
  console.log("Error:", err);
});
