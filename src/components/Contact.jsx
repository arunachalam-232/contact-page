const Contact = () => {
  return (
    <section className="contact-container">
      <div className="contact-info">
        <h2>Branding For You</h2>
        <p>Tranform your Future Today!</p>

        <h4>Address</h4>
        <p>
          BEST VISIONS <br />
          4rd Floor, 14th Cross Rd, <br />
          Thuvakudi, Trichy, <br />
          Tamilnadu 620010, India
        </p>

        <h4>Phone</h4>
        <p>+91 ********** <button className="btn2">View Number</button></p>
        

        <div className="actions">
          <button>📞Call Us</button>
          <button>💬Send Message</button>
          <button>📩Send Email</button>
        </div>
      </div>

      <form className="contact-form">
        <div className="row">
          <input placeholder="Your name*" />
          <input placeholder="Email*" />
        </div>
        <div className="row">
          <input placeholder="Phone" />
          <input placeholder="Company" />
        </div>
        <input placeholder="Location" />
        <textarea placeholder="Description" />

        <p className="privacy">
          By clicking on "Submit" button you accept the Privacy Policy and
          Processing of Personal data
        </p>

        <button className="btn-dark">Submit →</button>
      </form>
    </section>
  );
};

export default Contact;