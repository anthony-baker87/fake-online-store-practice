const ContactBar = () => {
  return (
    <>
      <div className="contact-bar">
        Please call{" "}
        <a href="tel:15555555555" className="phone-link">
          1 (555) 555 - 5555
        </a>{" "}
        to speak with a representative
      </div>

      <style>{`
        .contact-bar {
          width: 100%;
          background-color:#0070f3;
          color: white;
          text-align: center;
          padding: 12px 0;
          font-weight: bold;
          font-family: Arial, sans-serif;
          font-size: 16px;s
          top: 0;
          left: 0;
          z-index: 10000;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .phone-link {
          color: white;
          text-decoration: underline;
          cursor: pointer;
        }
        .phone-link:hover {
          color: #e0e0e0;
        }
      `}</style>
    </>
  );
};

export default ContactBar;
