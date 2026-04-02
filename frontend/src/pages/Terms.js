import PageBanner from "../components/PageBanner";
import sareeImg from "../assets/saree.jpg";

function Terms() {
  return (
    <div className="page legal-page">
      <PageBanner
        title="Terms & Conditions"
        subtitle="Last updated: March 2025"
        image={sareeImg}
      />

      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing and using Shreyas Boutique's website and services, you accept and agree to be bound by these Terms & Conditions.</p>
      </section>

      <section>
        <h2>2. Products & Pricing</h2>
        <p>We strive to display our products and prices accurately. We reserve the right to correct any errors and to modify prices without prior notice. All prices are in Indian Rupees (₹) unless otherwise stated.</p>
      </section>

      <section>
        <h2>3. Orders & Payment</h2>
        <p>By placing an order, you agree to provide accurate information. We reserve the right to refuse or cancel orders at our discretion. Payment is due at the time of order unless otherwise agreed.</p>
      </section>

      <section>
        <h2>4. Intellectual Property</h2>
        <p>All content on this website, including images, text, and designs, is the property of Shreyas Boutique and is protected by copyright laws.</p>
      </section>

      <section>
        <h2>5. Contact</h2>
        <p>For questions about these terms, contact us at hello@shreyasboutique.com</p>
      </section>
    </div>
  );
}

export default Terms;
