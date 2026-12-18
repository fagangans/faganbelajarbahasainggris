import katex from 'katex';
import 'katex/dist/katex.min.css';

const formulas = {
  'Hitung 1²−2²+3²−4²+⋯+99²−100².': ['Hitung nilai dari jumlah berikut.', String.raw`1^2-2^2+3^2-4^2+\cdots+99^2-100^2`],
};

export default function OsnMathFormula({ prompt }) {
  const formula = formulas[prompt];
  if (!formula) return <p className="osn-prompt">{prompt}</p>;
  const [intro, latex] = formula;
  return <>
    <p className="osn-prompt">{intro}</p>
    <div className="osn-formula" dangerouslySetInnerHTML={{
      __html: katex.renderToString(latex, { displayMode: true, trust: false }),
    }} />
  </>;
}
