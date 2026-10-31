
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h2>NOIRÉ</h2>
          <p>
            Thoughtful little luxuries
            <br />
            for a life well lived.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Help</h3>
          <a href="#about">Contact Us</a>
          <a href="#about">Shipping</a>
          <a href="#about">Returns</a>
          <a href="#about">FAQs</a>
        </div>

        <div className="footer-newsletter">
          <h3>A little note from us.</h3>
          <p>Stay updated with new collections and little surprises.</p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert("Thank you for subscribing!");
              event.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              required
            />
            <button type="submit">→</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 NOIRÉ. All rights reserved.</p>
        <p>Made with care, for the little things.</p>
      </div>
    </footer>
  );
}

export default Footer;
