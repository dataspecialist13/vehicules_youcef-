import { useParams } from 'react-router-dom';

const TITRES = {
  reparations: 'Réparations',
  entretien: 'Entretien',
  diagnostic: 'Diagnostic',
};

const TEXTES = {
  reparations: "Prise en charge mécanique, carrosserie, freinage, etc. (contenu à détailler selon le sujet).",
  entretien: "Vidange, filtres, plaquettes, révisions périodiques, etc.",
  diagnostic: "Diagnostic électronique/OBD, tests, devis détaillé.",
};

export default function ServicePage() {
  const { slug } = useParams();
  const titre = TITRES[slug] ?? 'Service';
  const texte = TEXTES[slug] ?? "Contenu à définir.";

  return (
    <div style={{ padding: '1rem' }}>
      <h2>{titre}</h2>
      <p>{texte}</p>
      <p style={{opacity:.7}}>({slug})</p>
    </div>
  );
}
