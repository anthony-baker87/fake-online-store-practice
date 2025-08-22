import Hero from "../components/Homepage/Hero";
import ContactBar from "../components/Homepage/ContactBar";
import UpgradeCTA from "../components/Homepage/UpgradeCTA";
import CustomerServiceCertificate from "../components/Homepage/CustomerServiceCertificate";

const Home = () => {
  return (
    <>
      <Hero />
      <ContactBar />
      <UpgradeCTA />
      <CustomerServiceCertificate />
    </>
  );
};

export default Home;
