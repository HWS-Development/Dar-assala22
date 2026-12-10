import Navbar from '../components/Navbar';
import OffersPageSection from '../components/OffersPageSection';
import Footer from '../components/Footer';
import OffersSeo from '../components/OffersSeo';

const Offers = () => {
  return (
    <div className="min-h-screen pt-20">
      <OffersSeo />
      <Navbar />
      <OffersPageSection />
      <Footer />
    </div>
  );
};

export default Offers;
