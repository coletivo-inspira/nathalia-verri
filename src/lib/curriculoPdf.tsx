// Gera o PDF do currículo na hora (botão "Baixar PDF" da página /curriculo).
import { createElement, type ReactElement } from 'react';
import { pdf, type DocumentProps } from '@react-pdf/renderer';
import CurriculoDocumento from './CurriculoDocumento';
import { perfil } from '../data/curriculo';

const documento = () => createElement(CurriculoDocumento) as unknown as ReactElement<DocumentProps>;

const nomeArquivo = () =>
  `Curriculo ${perfil.nome}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '') + '.pdf';

/** Gera o PDF e dispara o download no navegador */
export async function baixarCurriculoPdf() {
  const blob = await pdf(documento()).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nomeArquivo();
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
