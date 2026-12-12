import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="store-header">
      <Link aria-label="SECE Market home" className="store-brand" to="/">
        <span className="store-brand-mark" aria-hidden="true">s</span>
        <span>SECE <span className="store-brand-light">Market</span></span>
      </Link>
      <nav aria-label="Main navigation" className="store-navigation">
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/support">Sign in</Link>
        <Link className="store-navigation-cta" to="/register">Join us <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  )
}

export default Header;