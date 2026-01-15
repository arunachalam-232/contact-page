const Footer = () => {
  return (
    <>
    <footer className="footer">
      <div className="footer-grid">
        <div>
           <p>
          BEST VISIONS <br /><br />
          4rd Floor, 14th Cross Rd, <br />
          Thuvakudi, Trichy, <br />
          Tamilnadu 620010, India
        </p>
        <h4>Phone</h4>
        <p>+91 **********  <button className="btn2">View Number</button></p>
        <p>support@bestvisions.com</p>
        <div className="actions">
          <button>Send Message</button>
          <button>Send Email</button>
        </div>
        </div>

        <div>
          <h4>Details</h4>
          <a href="#">About Us</a>
          <a href="#">Infrastructure</a>
          <a href="#">Quality Assurance</a>
          <a href="#">Team</a>
          <a href="#">Contact us</a>
        </div>

        <div>
          <h4>Products</h4>
      <h4>Team 1</h4>
      <p>Vision Brand Sealing </p>
      <h4>Team 2</h4>
      <p>Vision Brand Sealing 2 </p>
      
        </div>
        
        
      </div>

      <p className="copyright">
        © 2025 Business Name. All Rights Reserved.
      </p>
    </footer>
    </>
  );
};

export default Footer;