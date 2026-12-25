import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import imageDesktop from '../assets/1.jpeg';
import imageMobile from '../assets/1_1.png';

const Hero = () => {
  return (
    <section
      id="home"
      // AQUI ESTÁ O SEGREDO DO NOVO LAYOUT:
      // pt-32 empurra para baixo do menu. pb-12 dá um respiro no final para telas pequenas.
      // lg:pt-0 lg:pb-0 lg:justify-center garante que o PC continue perfeitamente centralizado.
      className="relative min-h-screen flex flex-col pt-32 pb-12 lg:pt-0 lg:pb-0 lg:justify-center lg:items-center overflow-hidden bg-gradient-to-br from-[#f8f5f2] via-white via-10% to-[#f1ece7]"
    >
      {/* Background blur */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-[#eaded2] rounded-full blur-3xl opacity-40 pointer-events-none" />

      {/* --- IMAGEM DESKTOP (Oculta no mobile) --- */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 0.8, x: 0 }}
        transition={{ duration: 1 }}
        className="
          absolute
          right-[-120px]
          top-1/2
          -translate-y-1/2
          w-[730px]
          h-[950px]
          hidden lg:block
        "
      >
        {/* Glow */}
        <div className="absolute inset-0 bg-[#d8c7b8] blur-3xl opacity-30 rounded-full scale-90" />

        {/* Image */}
        <img
          src={imageDesktop}
          alt="Nathália Verri (Desktop)"
          className="
            relative
            w-full
            h-full
            object-cover
            rounded-[3rem]
            opacity-90
          "
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#f8f5f2]/20 to-[#f8f5f2]" />
      </motion.div>

      {/* --- CONTEÚDO PRINCIPAL --- */}
      {/* Retirei o padding daqui para não somar com o padding da section */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 md:px-12 w-full">
        
        {/* --- IMAGEM MOBILE (Oculta no desktop, visível no mobile) --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="block lg:hidden w-full h-[190px] sm:h-[480px] mb-8 relative rounded-[2rem] overflow-hidden shadow-2xl shadow-[#d8c7b8]/40"
        >
          <img
            src={imageMobile}
            alt="Nathália Verri (Mobile)"
            className="w-full h-full object-cover object-center"
          />
          {/* Degradê na base da imagem mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8f5f2] via-transparent to-transparent opacity-90" />
        </motion.div>

        {/* --- TEXTOS --- */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          {/* Tracking e quebra de texto */}
          <span className="block uppercase tracking-[0.2em] md:tracking-[0.4em] text-xs md:text-sm text-zinc-500 font-medium leading-relaxed">
            Marketing & Comunicação • Social Media • Estratégia de Conteúdo
          </span>

          {/* Título */}
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-playfair text-zinc-900 mt-6 leading-[1.1] md:leading-[0.95]">
            Nathália
            <br />
            Verri
          </h1>

          {/* Descrição */}
          <p className="max-w-2xl text-base sm:text-lg md:text-xl text-zinc-600 mt-6 md:mt-8 leading-relaxed font-light">
            Transformando comunicação, estratégia e presença digital
            em experiências que geram conexão e resultados.
          </p>

          {/* Botão */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-12">
            <a
              href="#trabalhos"
              className="
                px-8 py-4 bg-zinc-900 text-white rounded-full
                flex items-center justify-center gap-2
                hover:scale-105 transition-all duration-300
                w-full sm:w-fit
              "
            >
              Ver trabalhos
              <ArrowRight size={18} />
            </a>
            <Link
              to="/sobre"
              className="
                px-8 py-4 bg-white/50 border border-zinc-200/80 text-zinc-700 rounded-full
                flex items-center justify-center
                hover:bg-white hover:border-zinc-300 transition-all duration-300
                w-full sm:w-fit font-medium"
            >
              Conheça minha trajetória
            </Link>
            {/* <Link
              to="/manual-de-marca"
              className="
                px-8 py-4 bg-white/50 border border-zinc-200/80 text-zinc-700 rounded-full
                flex items-center justify-center
                hover:bg-white hover:border-zinc-300 transition-all duration-300
                w-full sm:w-fit font-medium"
            >
              Manual da Marca
            </Link> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;