import PageBanner from "../components/PageBanner";
import suitsImg from "../assets/suits.png";

function Privacy() {
  return (
    <div className="page legal-page">
      <PageBanner
        title="Privacy Policy"
        subtitle="Last updated: March 2025"
        image={suitsImg}
      />

      <section>
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide when you place an order, create an account, contact us, or subscribe to our newsletter. This may include your name, email address, phone number, shipping address, and payment details.</p>
      </section>

      <section>
        <h2>2. How We Use Your Information</h2>
        <p>We use your information to process orders, communicate with you, improve our services, and send relevant updates. We never sell your personal data to third parties.</p>
      </section>

      <section>
        <h2>3. Data Security</h2>
        <p>We implement appropriate security measures to protect your personal information. All transactions are processed through secure channels.</p>
      </section>

      <section>
        <h2>4. Cookies</h2>
        <p>Our website may use cookies to enhance your browsing experience and remember your preferences.</p>
      </section>

      <section>
        <h2>5. Contact Us</h2>
        <p>For privacy-related questions, contact us at hello@shreyasboutique.com</p>
      </section>
    </div>
  );
}

export default Privacy;
