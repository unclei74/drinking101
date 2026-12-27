import React from "react";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div>© {new Date().getFullYear()} Drinking 101</div>
          <div>Educational content • Drink responsibly</div>
        </div>
      </div>
    </footer>
  );
}
