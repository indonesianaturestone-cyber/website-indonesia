function Contact() {
  return (
    <section className="contact" id="contact" data-aos="fade-up">

      <div className="section-title">
        <span>CONTACT US</span>
        <h2>Let's Build Something Timeless</h2>
        <p>
          We supply premium Indonesian natural stone for projects worldwide.
          Feel free to contact us for inquiries and quotations.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="info-box">
            <h3>WhatsApp</h3>
            <p>+62 xxx xxxx xxxx</p>
          </div>

          <div className="info-box">
            <h3>Email</h3>
            <p>info@indonesianaturestone.com</p>
          </div>

          <div className="info-box">
            <h3>Location</h3>
            <p>Indonesia</p>
          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button>
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
