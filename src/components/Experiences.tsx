import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { projects } from '../data/projects';

const ease = [0.16, 1, 0.3, 1] as const;

// Troca automática de projeto
const AUTOPLAY_MS = 10000; // 10 segundos em cada projeto
const TICK_MS = 100;

// Paleta das abas — tons da identidade (nude, rosé, taupe, azul acinzentado...)
const tabColors = [
  { bg: '#EAD9CC', text: '#18181b' },
  { bg: '#D8C7B8', text: '#18181b' },
  { bg: '#C9A397', text: '#18181b' },
  { bg: '#EED7DA', text: '#18181b' },
  { bg: '#A9B8BF', text: '#18181b' },
  { bg: '#B89A82', text: '#18181b' },
  { bg: '#3F3A36', text: '#F8F5F2' },
];

// "Transfacil: Gestão..." -> "Transfacil" | "Rebranding – Ricardo Hamdan" -> "Ricardo Hamdan"
const shortTitle = (title: string) => {
  if (title.includes(':')) return title.split(':')[0].trim();
  if (title.includes(' – ')) return title.split(' – ')[1].trim();
  return title;
};

const pad = (n: number) => String(n).padStart(2, '0');

const Experiences = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0); // 0 → 1 dentro dos 10s
  const [paused, setPaused] = useState(false);
  const total = projects.length;

  // Só conta o tempo quando o carrossel está visível na tela
  const accordionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(accordionRef, { amount: 0.3 });

  // A cada 100ms soma o tempo; passou 10s, vai pro próximo (no último, volta pro primeiro)
  const elapsed = useRef(0);
  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => {
      elapsed.current += TICK_MS;
      if (elapsed.current >= AUTOPLAY_MS) {
        elapsed.current = 0;
        setActive((a) => (a + 1) % total);
      }
      setProgress(elapsed.current / AUTOPLAY_MS);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [inView, paused, total]);

  // Escolha manual reinicia a contagem
  const goTo = (index: number) => {
    elapsed.current = 0;
    setActive(index);
    setProgress(0);
  };

  return (
    <section id="trabalhos" className="py-24 md:py-32 px-4 md:px-12 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16 px-2 md:px-0"
        >
          <div className="max-w-2xl">
            <div className="w-12 h-[1px] bg-neutral-300 mb-8" />
            <span className="uppercase tracking-[0.25em] text-xs font-medium text-neutral-400 block mb-6">
              Portfólio
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-neutral-900 tracking-tight leading-[1.05]">
              Projetos que
              <br />
              <span className="font-serif italic text-neutral-500">contam histórias.</span>
            </h2>
          </div>

          <p className="text-sm text-neutral-500 md:text-right max-w-xs">
            {pad(total)} projetos · passam sozinhos a cada 10s, ou clique em uma aba
          </p>
        </motion.div>

        {/* Acordeão */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease }}
          ref={accordionRef}
          // Pausa enquanto o mouse está em cima (só mouse, pra não travar no celular)
          onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}
          className="flex flex-col md:flex-row gap-2 md:gap-3 h-[820px] md:h-[600px] lg:h-[640px]"
        >
          {projects.map((project, index) => {
            const isActive = index === active;
            const color = tabColors[index % tabColors.length];
            const tags = project.category.split('&').map((t) => t.trim());

            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={isActive ? `Abrir projeto ${project.title}` : `Ver ${project.title}`}
                onClick={() => (isActive ? navigate(`/projeto/${project.id}`) : goTo(index))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isActive) navigate(`/projeto/${project.id}`);
                    else goTo(index);
                  }
                }}
                style={{
                  flexGrow: isActive ? 1 : 0,
                  flexShrink: 0,
                  flexBasis: 'var(--tab-size)',
                  backgroundColor: color.bg,
                  color: color.text,
                }}
                className={`
                  group relative overflow-hidden rounded-[1.75rem] md:rounded-[2rem] cursor-pointer
                  [--tab-size:56px] md:[--tab-size:64px] lg:[--tab-size:76px]
                  transition-[flex-grow,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-4
                  ${isActive ? '' : 'hover:brightness-[0.97] md:hover:-translate-y-1'}
                `}
              >
                {/* --- ABA FECHADA --- */}
                <div
                  className={`
                    absolute inset-0 flex md:flex-col items-center justify-between
                    px-6 md:px-0 md:py-6
                    transition-opacity duration-300
                    ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-200'}
                  `}
                >
                  <span className="text-xs tracking-[0.15em] font-medium opacity-60">{pad(index + 1)}</span>
                  <span
                    className="
                      font-playfair text-lg md:text-xl lg:text-2xl whitespace-nowrap overflow-hidden text-ellipsis
                      max-w-[75%] md:max-w-none md:max-h-[75%]
                      md:[writing-mode:vertical-rl] md:rotate-180
                    "
                  >
                    {shortTitle(project.title)}
                  </span>
                </div>

                {/* --- ABA ABERTA --- */}
                <div
                  className={`
                    absolute inset-0 transition-opacity duration-500
                    ${isActive ? 'opacity-100 delay-300' : 'opacity-0 pointer-events-none'}
                  `}
                >
                  <img
                    src={project.cover}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10" />

                  {/* Topo: tags + contador */}
                  <div className="absolute top-4 md:top-6 left-4 md:left-6 right-4 md:right-6 flex items-start justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-zinc-800 text-[11px] md:text-xs tracking-wide"
                        >
                          {tag.toLowerCase()}
                        </span>
                      ))}
                    </div>
                    <span className="shrink-0 px-3 py-1.5 rounded-full bg-zinc-900/90 text-white text-[11px] md:text-xs tracking-[0.15em]">
                      {pad(index + 1)} / {pad(total)}
                    </span>
                  </div>

                  {/* Base: título + seta */}
                  <div className="absolute bottom-5 md:bottom-8 left-5 md:left-8 right-5 md:right-8 flex items-end justify-between gap-6">
                    <div className="text-white max-w-xl">
                      <p className="text-xs uppercase tracking-[0.25em] text-white/70 mb-3">{project.year}</p>
                      <h3 className="font-playfair text-2xl md:text-4xl lg:text-5xl leading-[1.05]">
                        {shortTitle(project.title)}
                      </h3>
                    </div>
                    <span className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white text-zinc-900 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight size={24} strokeWidth={1.5} />
                    </span>
                  </div>

                  {/* Barra de tempo até o próximo projeto */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/20">
                    <div
                      className="h-full bg-white/90 transition-[width] duration-100 ease-linear"
                      style={{ width: `${isActive ? Math.min(progress, 1) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Experiences;
