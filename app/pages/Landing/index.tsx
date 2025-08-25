import About from "./sections/About";
import ContactForm from "./sections/ContactUs";
import Gallery from "./sections/Gallery";
import Hero from "./sections/Hero";
import Highlights from "./sections/Highlights";
import Map from "./sections/Map";
import SearchListings from "./sections/SearchListings";
import Services from "./sections/Services";

const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <Highlights />
      <SearchListings />
      <Gallery />
      <Services />
      <ContactForm />
      <Map />
    </>
  );
};

export default HomePage;
