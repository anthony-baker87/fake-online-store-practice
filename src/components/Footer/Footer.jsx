const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__left">
          <h4>My Shop</h4>
          <p>© {new Date().getFullYear()} My Shop. All rights reserved.</p>
        </div>

        <div className="footer__links">
          <a href="/about">About Us</a>
          <a href="/product-catalog">Catalog</a>
          <a href="/contact">Contact</a>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: #222;
          color: #fff;
          padding: 20px 0;
        }
        .footer__container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }
        .footer__left h4 {
          margin: 0;
        }
        .footer__left p {
          margin: 5px 0 0;
          font-size: 14px;
          color: #ccc;
        }
        .footer__links {
          display: flex;
          gap: 15px;
        }
        .footer__links a {
          color: #fff;
          text-decoration: none;
          font-size: 14px;
        }
        .footer__links a:hover {
          text-decoration: underline;
        }
        @media (max-width: 600px) {
          .footer__container {
            flex-direction: column;
            text-align: center;
          }
          .footer__links {
            margin-top: 10px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
