const About = () => {
  return (
    <div className="about-page">
      <h1>About Us</h1>
      <p>
        The #1 site for today's best fashion! At My Shop, we believe style
        should be effortless, affordable, and accessible to everyone. Our
        curated collection features the latest trends, timeless classics, and
        unique pieces that help you express yourself with confidence.
      </p>
      <p>
        From everyday essentials to statement outfits, we work hard to bring you
        quality products that combine comfort, durability, and standout design.
        Whether you’re refreshing your wardrobe or searching for the perfect
        gift, our team is here to help make your shopping experience smooth and
        enjoyable.
      </p>
      <p>Thank you for choosing My Shop — where fashion meets passion.</p>

      <style>{`
        .about-page {
          max-width: 800px;
          margin: 40px auto;
          padding: 0 20px;
          font-family: Arial, sans-serif;
          line-height: 1.6;
        }
        .about-page h1 {
          font-size: 2rem;
          margin-bottom: 20px;
          color: #222;
        }
        .about-page p {
          font-size: 1rem;
          margin-bottom: 15px;
          color: #444;
        }
      `}</style>
    </div>
  );
};

export default About;
