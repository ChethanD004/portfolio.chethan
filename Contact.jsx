import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2>Get In Touch</h2>
        <p>If you'd like to collaborate or just say hi, feel free to reach out!</p>

        <div className="contact-info">
          <div className="contact-item">
            <h3>Email</h3>
            <a href="mailto:chethandasariahgari@gmail.com" target="_blank" rel="noopener noreferrer">
              chethandasariahgari@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <h3>LinkedIn</h3>
            <p onClick={() => window.open("https://www.linkedin.com/in/chethan-dasariahgari-295883288/", "_blank")}><a href="My Linkedin">My Linkedin</a></p>
          </div>

          <div className="contact-item">
            <h3>Phone</h3>
            <a href="tel:+918008876901">📞 +91 80088 76901</a>
          </div>
        </div>

        <div className="contact-form-placeholder">
          {/* Optional: You can integrate a contact form here in the future */}
        </div>
      </div>
    </section>
  );
}

export default Contact;
