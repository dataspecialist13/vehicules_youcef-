import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      <section className="hero">
        <h1>Bienvenue chez Garage Auto</h1>
        <p>Votre satisfaction, notre priorité</p>
      </section>

      <section className="services">
        <h2>Nos Services</h2>
        <ul className="services-list">
          <li><Link to="/services/reparations">Réparations</Link></li>
          <li><Link to="/services/entretien">Entretien</Link></li>
          <li><Link to="/services/diagnostic">Diagnostic</Link></li>
          <li><Link to="/vehicules">Vente de véhicules</Link></li>
        </ul>
      </section>

      <section className="contact">
        <h2>Contactez-nous</h2>
        <p>Adresse: 123 Rue de la vroum vroum, Paris</p>
        <p>Téléphone: +33 6 23 45 67 89</p>
        <p>Email: contact@garageauto.fr</p>
      </section>
    </div>
  );
};

export default HomePage;
