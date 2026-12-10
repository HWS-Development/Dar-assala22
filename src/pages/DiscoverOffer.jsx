import Navbar from "../components/Navbar";
import Hero from '../components/Hero';
import Footer from "../components/Footer";
import DiscoverOfferPageSection from "../components/DiscoverOfferPageSection";
import { useParams } from 'react-router-dom';
import { getOfferId } from '../data/offersData';
import OffersSeo from '../components/OffersSeo';
import NewYearsEvePage from '../components/NewYearsEvePage';

const DiscoverOffer = () => {
  const { id } = useParams();
  return (
    <div className="min-h-screen">
      {getOfferId(id) && <OffersSeo offerId={getOfferId(id)} />}
      <Navbar />
      {getOfferId(id) === 'new-years-eve' ? <NewYearsEvePage /> : <><Hero /><DiscoverOfferPageSection /></>}
      <Footer />
    </div>
  );
};

export default DiscoverOffer;
