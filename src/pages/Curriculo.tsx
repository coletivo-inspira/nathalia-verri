import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, LoaderCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTopButton';
import {
  perfil,
  resumo,
  experiencias,
  projetosEAtividades,
  formacao,
  idiomas,
  competencias,
  ferramentas,
  type ItemCurriculo,
} from '../data/curriculo';

const ease = [0.16, 1, 0.3, 1] as const;

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="block uppercase tracking-[0.25em] text-xs font-medium text-zinc-500 lg:pt-3">
    {children}
  </span>
);

const Bloco = ({ titulo, children }: { titulo: string; children: React.ReactNode }) => (
  <div className="grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-16 py-14 md:py-20 border-b border-zinc-200 last:border-b-0">
    <Label>{titulo}</Label>
    <div>{children}</div>
  </div>
);

const Entrada = ({ item, grande = true }: { item: ItemCurriculo; grande?: boolean }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.8, ease }}
    className="border-t border-zinc-900 pt-8 pb-12 last:pb-0"
  >
    <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-4">
      <div>
        <h3 className={`font-playfair text-zinc-900 leading-[1.05] ${grande ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'}`}>
          {item.empresa}
        </h3>
        <p className="mt-2 text-lg font-medium text-zinc-700">{item.cargo}</p>
      </div>
      {item.periodo && (
        <span className="self-start shrink-0 px-4 py-1.5 rounded-full bg-[#eaded2] text-zinc-800 text-xs tracking-[0.1em]">
          {item.periodo}
        </span>
      )}
    </div>
    <p className="mt-5 max-w-3xl text-zinc-600 leading-relaxed">{item.descricao}</p>
    {item.projetoId && (
      <Link
        to={`/projeto/${item.projetoId}`}
        className="inline-flex items-center gap-1.5 mt-5 text-sm text-zinc-900 border-b border-zinc-900/30 hover:border-zinc-900 transition-colors"
      >
        Ver projeto <ArrowUpRight size={14} />
      </Link>
    )}
  </motion.article>
);

const Curriculo = () => {
  const [gerando, setGerando] = useState(false);

  // Gera o PDF na hora com o conteúdo de data/curriculo.ts (sem menu nem rodapé)
  const baixarPdf = async () => {
    if (gerando) return;
    setGerando(true);
    try {
      const { baixarCurriculoPdf } = await import('../lib/curriculoPdf');
      await baixarCurriculoPdf();
    } catch (err) {
      console.error('Erro ao gerar o PDF do currículo', err);
      alert('Não foi possível gerar o PDF agora. Tente novamente.');
    } finally {
      setGerando(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f2] font-inter text-brand-text">
      <Navbar variant="dark" />

      {/* --- TOPO ESCURO --- */}
      <header className="relative bg-zinc-900 text-white pt-36 md:pt-44 pb-20 md:pb-28 px-6 md:px-12 overflow-hidden">
        <div className="absolute top-[-200px] right-[-150px] w-[520px] h-[520px] bg-[#d8c7b8] rounded-full blur-3xl opacity-[0.07] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#eaded2] text-zinc-900 text-xs tracking-[0.15em]">
                currículo
              </span>

              <button
                onClick={baixarPdf}
                disabled={gerando}
                className="
                  inline-flex items-center gap-2.5 px-5 md:px-6 py-2.5 md:py-3 rounded-full
                  border border-white/20 text-white text-sm font-medium
                  hover:bg-white hover:text-zinc-900 hover:border-white
                  disabled:opacity-60 disabled:cursor-wait
                  transition-all duration-300
                "
              >
                {gerando ? <LoaderCircle size={16} className="animate-spin" /> : <Download size={16} />}
                {gerando ? 'Gerando PDF…' : 'Baixar PDF'}
              </button>
            </div>

            <h1 className="font-playfair text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.95] mt-8 max-w-4xl">
              {perfil.nome.split(' ').map((parte, i) => (
                <span key={i} className="block">{parte}</span>
              ))}
            </h1>

            <p className="mt-8 text-base md:text-lg text-[#d8c7b8] tracking-wide">{perfil.titulo}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-16 mt-16 md:mt-24"
          >
            <span className="block uppercase tracking-[0.25em] text-xs font-medium text-zinc-500 lg:pt-1.5">
              Resumo
            </span>
            <div className="max-w-3xl">
              <p className="text-lg md:text-xl leading-relaxed text-zinc-300 font-light">{resumo}</p>

            </div>
          </motion.div>
        </div>
      </header>

      {/* --- CONTEÚDO --- */}
      <main className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <Bloco titulo="Experiência profissional">
            {experiencias.map((item) => (
              <Entrada key={item.empresa} item={item} />
            ))}
          </Bloco>

          <Bloco titulo="Projetos & atividades">
            {projetosEAtividades.map((item) => (
              <Entrada key={item.empresa} item={item} grande={false} />
            ))}
          </Bloco>

          <Bloco titulo="Formação">
            <div className="space-y-0">
              {formacao.map((f) => (
                <div
                  key={f.curso}
                  className="border-t border-zinc-900 py-7 flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div>
                    <h3 className="font-playfair text-2xl md:text-3xl text-zinc-900">{f.curso}</h3>
                    <p className="mt-1 text-zinc-500">{f.instituicao}</p>
                  </div>
                  {f.periodo && (
                    <span className="self-start shrink-0 px-4 py-1.5 rounded-full bg-[#eaded2] text-zinc-800 text-xs tracking-[0.1em]">
                      {f.periodo}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Bloco>

          <Bloco titulo="Idiomas">
            {idiomas.map((i) => (
              <div key={i.idioma} className="border-t border-zinc-900 py-7">
                <h3 className="font-playfair text-2xl md:text-3xl text-zinc-900">{i.idioma}</h3>
                <p className="mt-1 text-zinc-500">{i.nivel}</p>
              </div>
            ))}
          </Bloco>

          <Bloco titulo="Competências">
            <div className="flex flex-wrap gap-3">
              {competencias.map((c) => (
                <span key={c} className="px-4 py-2 border border-zinc-300 rounded-full text-sm text-zinc-700">
                  {c}
                </span>
              ))}
            </div>
          </Bloco>

          <Bloco titulo="Ferramentas">
            <div className="flex flex-wrap gap-3">
              {ferramentas.map((f) => (
                <span key={f} className="px-4 py-2 rounded-full bg-white text-sm text-zinc-700 shadow-sm">
                  {f}
                </span>
              ))}
            </div>
          </Bloco>
        </div>
      </main>

      <Contact />
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default Curriculo;
