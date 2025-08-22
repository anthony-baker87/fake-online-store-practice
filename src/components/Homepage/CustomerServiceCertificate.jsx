import certificateImage from "../../assets/certificate.webp";

const CustomerServiceCertificate = () => {
  return (
    <div className="certificate-container">
      <div className="certificate-text">
        <h1>Certificate of Customer Service Excellence</h1>
        <p>
          This certificate is proudly presented to <strong>Peter Parker</strong>{" "}
          for outstanding dedication and commitment to providing exceptional
          customer service.
        </p>
        <p>
          Your professionalism, empathy, and problem-solving skills have set a
          gold standard for our team and inspired others to excel.
        </p>
        <p className="signature">
          Signed,
          <br />
          Jane Smith
          <br />
          Customer Service Director
        </p>
      </div>
      <div className="certificate-image">
        <img src={certificateImage} alt="Certificate" />
      </div>

      <style>{`
        .certificate-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          padding: 2rem;
          border: 2px solid #ccc;
          border-radius: 12px;
          background-color: #fdfdfd;
          max-width: 900px;
          margin: auto auto 40px auto;
        }
        @media (max-width: 768px) {
            .certificate-container {
                margin: auto 10px 40px 10px;
            }
        }
        .certificate-text {
          flex: 1;
          color: black;
        }
        .certificate-text h1 {
          font-size: 1.8rem;
          margin-bottom: 1rem;
          color: #003366;
        }
        .certificate-text p {
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        .certificate-text .signature {
          font-style: italic;
          margin-top: 2rem;
        }
        .certificate-image img {
          max-width: 300px;
          border-radius: 8px;
        }
        @media (max-width: 600px) {
          .certificate-container {
            flex-direction: column;
            text-align: center;
          }
          .certificate-image img {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default CustomerServiceCertificate;
