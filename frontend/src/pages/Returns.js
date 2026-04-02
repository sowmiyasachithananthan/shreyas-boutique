import PageBanner from "../components/PageBanner";
import lehengaImg from "../assets/lehenga.png";

function Returns() {
  return (
    <div className="page legal-page">
      <PageBanner
        title="Returns & Refunds"
        subtitle="Last updated: March 2025"
        image={lehengaImg}
      />

      <section>
        <h2>1. Return Policy</h2>
        <p>We want you to love your purchase. If you're not completely satisfied, you may return most unused items in their original condition within 7 days of delivery for a refund or exchange.</p>
      </section>

      <section>
        <h2>2. Eligibility</h2>
        <p>Items must be unworn, unwashed, and in original packaging with tags attached. Custom or personalized items may not be eligible for return.</p>
      </section>

      <section>
        <h2>3. How to Return</h2>
        <p>Contact us at hello@shreyasboutique.com or call +91 98765 43210 to initiate a return. We'll provide you with return instructions. Please include your order number and reason for return.</p>
      </section>

      <section>
        <h2>4. Refunds</h2>
        <p>Once we receive your return, we'll inspect the item and process your refund within 5-7 business days. Refunds will be credited to your original payment method.</p>
      </section>

      <section>
        <h2>5. Exchanges</h2>
        <p>Need a different size or color? We're happy to arrange an exchange. Contact us within 7 days of receipt to arrange an exchange.</p>
      </section>

      <section>
        <h2>6. Questions?</h2>
        <p>Reach us at hello@shreyasboutique.com or visit our store at T. Nagar, Chennai.</p>
      </section>
    </div>
  );
}

export default Returns;
