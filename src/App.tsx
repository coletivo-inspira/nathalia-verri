import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experiences from './components/Experiences';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';

// Home: direto ao ponto — apresentação, trabalhos e contato.
// "Sobre" e "Currículo" ficam em páginas próprias (/sobre e /curriculo).
function App() {
  return (
    <div className="min-h-screen bg-brand-offwhite font-inter text-brand-text">
      <Navbar />
      <main>
        <Hero />
        <Experiences />
        <Contact />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
