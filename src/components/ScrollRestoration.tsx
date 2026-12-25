import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';

const ScrollRestoration = () => {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Links como "/#trabalhos" vindos de outra página: espera a Home renderizar e rola até a seção
      let tries = 0;
      const tryScroll = () => {
        const el = document.getElementById(hash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (tries++ < 20) {
          setTimeout(tryScroll, 50);
        }
      };
      tryScroll();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, search, hash]);

  useEffect(() => {
    // Envia o evento de pageview para o Google Analytics a cada mudança de rota
    ReactGA.send({ hitType: "pageview", page: pathname + search });
  }, [pathname, search]);

  return null;
};

export default ScrollRestoration;
