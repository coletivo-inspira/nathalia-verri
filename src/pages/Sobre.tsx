import Navbar from '../components/Navbar';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTopButton';

const Sobre = () => {
  return (
    <div className="min-h-screen bg-brand-offwhite font-inter text-brand-text">
      <Navbar />
      <main>
        <About />
        <Contact />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default Sobre;
