import {Link} from 'react-router-dom'
import './index.css'

const Header = () => (
  <nav className="nav-header">
    <Link to="/" className="logo-link">
      <h1 className="logo-heading">
        COVID19<span className="india-text">INDIA</span>
      </h1>
    </Link>

    <ul className="nav-menu">
      <li>
        <Link to="/" className="nav-link">
          <button type="button" className="nav-button">
            Home
          </button>
        </Link>
      </li>

      <li>
        <Link to="/about" className="nav-link">
          <button type="button" className="nav-button">
            About
          </button>
        </Link>
      </li>

      <li>
        <Link to="/vaccination" className="nav-link">
          <button type="button" className="nav-button">
            Vaccination
          </button>
        </Link>
      </li>
    </ul>
  </nav>
)

export default Header
