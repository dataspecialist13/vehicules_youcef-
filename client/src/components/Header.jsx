import { Link } from 'react-router-dom'
import './Header.css';

const Header = () => {
  return (
    <header className="headerhead">
      <h1>Garage Auto</h1>
      <Link to="/auth">
        <button className="login-button">Connexion</button>
      </Link>
      <Link to="/vehicules">
        <button className="login-button">Véhicules</button>
      </Link>
    </header>
  );
};

export default Header;
