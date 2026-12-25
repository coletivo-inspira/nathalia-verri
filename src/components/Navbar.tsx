import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const links = [
  { name: 'Trabalhos', to: '/#trabalhos' },
  { name: 'Sobre', to: '/sobre' },
  { name: 'Currículo', to: '/curriculo' },
  { name: 'Contato', to: '/#contato' },
];

type NavbarProps = {
  /** Use "dark" quando o topo da página tiver fundo escuro (ex.: Currículo) */
  variant?: 'light' | 'dark';
};

const Navbar = ({ variant = 'light' }: NavbarProps) => {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const onDark = variant === 'dark' && !scroll && !open;

  const isActive = (to: string) => !to.includes('#') && pathname === to;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scroll || open
          ? 'bg-white/70 backdrop-blur-xl border-b border-zinc-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <Link
          to="/"
          className={`font-playfair text-2xl transition-colors ${onDark ? 'text-white' : 'text-zinc-900'}`}
        >
          NV.
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className={`text-sm transition-colors relative ${
                onDark
                  ? isActive(link.to) ? 'text-white' : 'text-zinc-400 hover:text-white'
                  : isActive(link.to) ? 'text-zinc-900' : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {link.name}
              {isActive(link.to) && (
                <span className={`absolute -bottom-1.5 left-0 w-full h-px ${onDark ? 'bg-white' : 'bg-zinc-900'}`} />
              )}
            </Link>
          ))}
        </div>

        <button
          className={`md:hidden ${onDark ? 'text-white' : 'text-zinc-900'}`}
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="md:hidden bg-white border-t border-zinc-200"
          >
            <div className="flex flex-col p-6 gap-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={isActive(link.to) ? 'text-zinc-900 font-medium' : 'text-zinc-700'}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
