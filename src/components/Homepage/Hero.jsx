import { Link } from "react-router-dom";
import { isMobile } from "../../utils/Utilities";

const Hero = (props) => {
  return (
    <div className="hero-container">
      <div className="hero-left">
        <h1>Welcome to Anthony Baker's Shop</h1>
        <div className="hero-copy">The #1 site for today's best fashion!</div>
        <Link to="/product-catalog" className="hero-button">
          Search Our Catalog
        </Link>
      </div>
      <div className="hero-right">
        <img
          src="/src/assets/homepage-hero.webp"
          alt="Hero"
          style={{
            width: isMobile() ? "100vw" : 560,
            height: isMobile() ? 600 : 360,
            borderRadius: isMobile() ? 0 : 8,
          }}
          className="hero-image"
        />
      </div>
      <style>{`
        h1 {
            color: black;
        }
        .hero-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 2rem auto;
          padding: 0 1rem;
          gap: 2rem;
          position: relative;
        }
        .hero-left {
          flex: 1;
        }
        .hero-right {
          flex: 1;
          text-align: right;
          position: relative;
        }
        .hero-button {
          display: inline-block;
          margin-top: 1rem;
          padding: 0.75rem 1.5rem;
          background-color: #0070f3;
          color: white;
          text-decoration: none;
          font-weight: bold;
          border-radius: 6px;
          cursor: pointer;
        }
        .hero-copy {
          color: black;
          font-size: 16px;
        }
        .hero-image {
          width: 100%;
          max-width: 560px;
          height: auto;
          border-radius: 8px;
          display: block;
        }
        @media (max-width: 768px) {
          h1 {
            color: white;
          }
          .hero-container {
            flex-direction: column;
            text-align: center;
            margin: 0;
            padding: 0 1rem;
          }
          .hero-right {
            order: -1;
            text-align: center;
            margin-left: -1rem;
            margin-right: -1rem;
            position: relative;
          }
          .hero-left {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            color: white;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 1rem;
            box-sizing: border-box;
            border-radius: 0;
            margin: 0;
            z-index: 10;
          }
          .hero-copy {
            font-size: 14px;
            color: white;
          }
          .hero-button {
            padding: 0.65rem 1.25rem;
            font-size: 14px;
            width: 90%;
          }
          .hero-image {
            max-width: 100vw;
            border-radius: 0;
            display: block;
          }
        }
      `}</style>
    </div>
  );
};

export default Hero;
