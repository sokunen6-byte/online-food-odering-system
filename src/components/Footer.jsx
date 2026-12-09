// Persistent application footer displaying the dynamic copyright year.
function Footer() {
  // Compute the current year automatically so the copyright never goes stale.
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-inner">
        <p>Copyright © {currentYear} by En Hacker</p>
        <p className="footer-sub">
          React.js Online Food Ordering System • LocalStorage Demo
        </p>
      </div>
    </footer>
  );
}

export default Footer;
