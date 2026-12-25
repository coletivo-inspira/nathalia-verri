import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import image2 from '../assets/3.jpeg';
import { competencias, ferramentas } from '../data/curriculo';

const ease = [0.16, 1, 0.3, 1] as const;

const destaques = [
  { titulo: 'Publicidade e Propaganda', detalhe: 'UNA • 2025 — 2028' },
  { titulo: 'Social Media', detalhe: 'Transfacil • desde 2025' },
  { titulo: 'Embaixadora', detalhe: 'Creators Club | Synergy.co' },
  { titulo: 'Técnico em Administração', detalhe: 'Gestão e processos' },
];

const About = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#f8f5f2] via-white via-20% to-[#f1ece7] pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute top-[-120px] right-[-120px] w-[420px] h-[420px] bg-[#eaded2] rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-14 lg:mb-20"
        >
          <span className="block uppercase tracking-[0.25em] text-xs font-medium text-zinc-500 mb-6">
            Sobre
          </span>
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl text-zinc-900 leading-[1]">
            Comunicação que
            <br />
            <span className="italic text-zinc-500">gera conexão.</span>
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-24 items-start">
          {/* FOTO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="lg:sticky lg:top-28"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-[32px] border border-zinc-200" />
              <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-br from-zinc-100 to-zinc-50" />
              <img
                src={image2}
                alt="Nathália Verri"
                className="relative w-full rounded-[24px] object-cover shadow-xl"
              />
            </div>
          </motion.div>

          {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="space-y-16"
          >
            <div className="space-y-8">
              <p className="text-2xl lg:text-3xl leading-snug text-zinc-800 font-playfair">
                Estudante de Publicidade e Propaganda com formação técnica em Administração, atuando na
                interseção entre marketing, comercial e comunicação estratégica.
              </p>
              <p className="text-lg leading-relaxed text-zinc-600">
                Minha experiência reúne prospecção comercial, SDR, relacionamento com clientes, branding,
                redes sociais e produção de conteúdo, sempre com foco em crescimento de marcas e geração de
                oportunidades.
              </p>
              <p className="text-lg leading-relaxed text-zinc-600">
                Busco transformar estratégia em resultado através da comunicação, combinando criatividade,
                análise e visão de negócios.
              </p>
            </div>

            {/* DESTAQUES */}
            <div className="grid sm:grid-cols-2 gap-x-10">
              {destaques.map((d) => (
                <div key={d.titulo} className="border-t border-zinc-300 py-6">
                  <h3 className="font-playfair text-xl md:text-2xl text-zinc-900">{d.titulo}</h3>
                  <p className="text-sm text-zinc-500 mt-1">{d.detalhe}</p>
                </div>
              ))}
            </div>

            {/* HABILIDADES */}
            <div>
              <h3 className="font-playfair text-3xl md:text-4xl text-zinc-900 border-b border-zinc-300 pb-4 mb-8">
                Habilidades
              </h3>
              <div className="flex flex-wrap gap-3">
                {[...competencias, ...ferramentas].map((skill) => (
                  <span key={skill} className="px-4 py-2 border border-zinc-300 rounded-full text-sm text-zinc-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/curriculo"
                className="px-8 py-4 bg-zinc-900 text-white rounded-full flex items-center justify-center gap-2 hover:scale-105 transition-all duration-300"
              >
                Ver currículo completo
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/#trabalhos"
                className="px-8 py-4 bg-white/60 border border-zinc-200 text-zinc-800 rounded-full flex items-center justify-center gap-2 hover:bg-white hover:border-zinc-300 transition-all duration-300"
              >
                Ver trabalhos
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
