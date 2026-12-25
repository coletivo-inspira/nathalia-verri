// Layout do PDF do currículo. O conteúdo vem de src/data/curriculo.ts.
// Sem menu, sem contato/rodapé do site: só o conteúdo do currículo.
import { Document, Page, View, Text, Link, Font, StyleSheet } from '@react-pdf/renderer';

import inter300 from '@fontsource/inter/files/inter-latin-300-normal.woff';
import inter400 from '@fontsource/inter/files/inter-latin-400-normal.woff';
import inter500 from '@fontsource/inter/files/inter-latin-500-normal.woff';
import playfair400 from '@fontsource/playfair-display/files/playfair-display-latin-400-normal.woff';
import playfair400i from '@fontsource/playfair-display/files/playfair-display-latin-400-italic.woff';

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

Font.register({
  family: 'Inter',
  fonts: [
    { src: inter300, fontWeight: 300 },
    { src: inter400, fontWeight: 400 },
    { src: inter500, fontWeight: 500 },
  ],
});
Font.register({
  family: 'Playfair',
  fonts: [
    { src: playfair400, fontWeight: 400 },
    { src: playfair400i, fontWeight: 400, fontStyle: 'italic' },
  ],
});
// Não quebrar palavras em português com hífen
Font.registerHyphenationCallback((word) => [word]);

const c = {
  fundo: '#F8F5F2',
  escuro: '#18181B',
  nude: '#EADED2',
  taupe: '#D8C7B8',
  texto: '#3F3F46',
  suave: '#52525B',
  label: '#71717A',
  linha: '#E4E4E7',
};

const LABEL_W = 118;

const s = StyleSheet.create({
  // paddingTop dá respiro no topo das páginas 2+; o header compensa com margem negativa na página 1
  page: { backgroundColor: c.fundo, fontFamily: 'Inter', fontSize: 9, color: c.texto, paddingTop: 36, paddingBottom: 46 },

  // Topo escuro
  header: { backgroundColor: c.escuro, marginTop: -36, paddingTop: 38, paddingBottom: 30, paddingHorizontal: 44 },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: c.nude,
    color: c.escuro,
    fontSize: 7.5,
    letterSpacing: 1,
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: 10,
  },
  nome: { fontFamily: 'Playfair', fontSize: 40, color: '#FFFFFF', marginTop: 16, lineHeight: 1.05 },
  titulo: { fontSize: 9.5, color: c.taupe, marginTop: 10, letterSpacing: 0.3 },
  contatos: { flexDirection: 'row', alignItems: 'center', marginTop: 8, fontSize: 8, color: '#A1A1AA' },
  separador: { marginHorizontal: 8, color: '#71717A' },
  contatoLink: { color: '#A1A1AA', textDecoration: 'none' },
  resumoRow: { flexDirection: 'row', marginTop: 24 },
  resumoTexto: { flex: 1, fontSize: 9.5, fontWeight: 300, lineHeight: 1.6, color: '#D4D4D8' },

  // Blocos
  body: { paddingHorizontal: 44 },
  bloco: { flexDirection: 'row', paddingVertical: 18, borderBottomWidth: 0.5, borderBottomColor: c.linha },
  blocoUltimo: { flexDirection: 'row', paddingVertical: 18 },
  label: { width: LABEL_W, fontSize: 6.5, letterSpacing: 1.6, color: c.label, textTransform: 'uppercase', paddingTop: 4 },
  conteudo: { flex: 1 },

  // Entradas
  entrada: { borderTopWidth: 1, borderTopColor: c.escuro, paddingTop: 9, marginBottom: 12 },
  entradaTopo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  empresa: { fontFamily: 'Playfair', fontSize: 16, color: c.escuro, lineHeight: 1.15 },
  empresaMenor: { fontFamily: 'Playfair', fontSize: 13.5, color: c.escuro, lineHeight: 1.15 },
  cargo: { fontSize: 9, fontWeight: 500, color: c.texto, marginTop: 2 },
  periodo: {
    backgroundColor: c.nude,
    color: '#27272A',
    fontSize: 7,
    letterSpacing: 0.6,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
    marginLeft: 12,
  },
  descricao: { fontSize: 8.8, lineHeight: 1.55, color: c.suave, marginTop: 6 },
  verProjeto: { fontSize: 7.8, color: c.escuro, marginTop: 5, textDecoration: 'underline' },

  subtexto: { fontSize: 8.5, color: c.label, marginTop: 2 },

  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  chip: {
    fontSize: 8,
    color: c.texto,
    borderWidth: 0.6,
    borderColor: '#D4D4D8',
    borderRadius: 10,
    paddingVertical: 3.5,
    paddingHorizontal: 9,
  },
  chipCheio: {
    fontSize: 8,
    color: c.texto,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 3.5,
    paddingHorizontal: 9,
  },

  rodape: {
    position: 'absolute',
    bottom: 20,
    left: 44,
    right: 44,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 7,
    color: '#A1A1AA',
  },
});

const Bloco = ({ titulo, ultimo, children }: { titulo: string; ultimo?: boolean; children: React.ReactNode }) => (
  <View style={ultimo ? s.blocoUltimo : s.bloco}>
    <Text style={s.label} minPresenceAhead={60}>
      {titulo}
    </Text>
    <View style={s.conteudo}>{children}</View>
  </View>
);

const Entrada = ({ item, menor }: { item: ItemCurriculo; menor?: boolean }) => (
  <View style={s.entrada} wrap={false}>
    <View style={s.entradaTopo}>
      <View style={{ flex: 1 }}>
        <Text style={menor ? s.empresaMenor : s.empresa}>{item.empresa}</Text>
        <Text style={s.cargo}>{item.cargo}</Text>
      </View>
      {item.periodo ? <Text style={s.periodo}>{item.periodo}</Text> : null}
    </View>
    <Text style={s.descricao}>{item.descricao}</Text>
    {item.projetoId ? (
      <Link src={`${perfil.site}/projeto/${item.projetoId}`} style={s.verProjeto}>
        Ver projeto no portfólio
      </Link>
    ) : null}
  </View>
);

const CurriculoDocumento = () => {
  const site = perfil.site.replace(/^https?:\/\//, '');
  return (
    <Document title={`Currículo — ${perfil.nome}`} author={perfil.nome} language="pt-BR">
      <Page size="A4" style={s.page}>
        {/* Topo */}
        <View style={s.header}>
          <Text style={s.pill}>currículo</Text>
          <Text style={s.nome}>{perfil.nome}</Text>
          <Text style={s.titulo}>{perfil.titulo}</Text>
          <View style={s.contatos}>
            <Link src={`mailto:${perfil.email}`} style={s.contatoLink}>{perfil.email}</Link>
            <Text style={s.separador}>•</Text>
            <Link src={`https://${perfil.linkedin}`} style={s.contatoLink}>{perfil.linkedin}</Link>
            <Text style={s.separador}>•</Text>
            <Link src={perfil.site} style={s.contatoLink}>{site}</Link>
          </View>

          <View style={s.resumoRow}>
            <Text style={[s.label, { paddingTop: 2 }]}>Resumo</Text>
            <Text style={s.resumoTexto}>{resumo}</Text>
          </View>
        </View>

        {/* Conteúdo */}
        <View style={s.body}>
          <Bloco titulo="Experiência profissional">
            {experiencias.map((item) => (
              <Entrada key={item.empresa} item={item} />
            ))}
          </Bloco>

          <Bloco titulo="Projetos & atividades">
            {projetosEAtividades.map((item) => (
              <Entrada key={item.empresa} item={item} menor />
            ))}
          </Bloco>

          <Bloco titulo="Formação">
            {formacao.map((f) => (
              <View key={f.curso} style={s.entrada} wrap={false}>
                <View style={s.entradaTopo}>
                  <View style={{ flex: 1 }}>
                    <Text style={s.empresaMenor}>{f.curso}</Text>
                    <Text style={s.subtexto}>{f.instituicao}</Text>
                  </View>
                  {f.periodo ? <Text style={s.periodo}>{f.periodo}</Text> : null}
                </View>
              </View>
            ))}
          </Bloco>

          <Bloco titulo="Idiomas">
            {idiomas.map((i) => (
              <View key={i.idioma} style={s.entrada} wrap={false}>
                <Text style={s.empresaMenor}>{i.idioma}</Text>
                <Text style={s.subtexto}>{i.nivel}</Text>
              </View>
            ))}
          </Bloco>

          <Bloco titulo="Competências">
            <View style={s.chips}>
              {competencias.map((item) => (
                <Text key={item} style={s.chip}>{item}</Text>
              ))}
            </View>
          </Bloco>

          <Bloco titulo="Ferramentas" ultimo>
            <View style={s.chips}>
              {ferramentas.map((item) => (
                <Text key={item} style={s.chipCheio}>{item}</Text>
              ))}
            </View>
          </Bloco>
        </View>

        <View style={s.rodape} fixed>
          <Text>{perfil.nome} — Currículo</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
};

export default CurriculoDocumento;
