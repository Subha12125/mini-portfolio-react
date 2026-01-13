import "../CSS/contact.css";

export const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-container">
        <h2>Connect With Me</h2>

        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="Enter your name" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Write your message..."
              required
            />
          </div>

          <div className="form-button">
            <button type="submit">Send Message</button>
          </div>
        </form>
      </div>
    </section>
  );
};
