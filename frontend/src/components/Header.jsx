import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
  const location = useLocation();

  return (
    <header className="header-area">
      <div className="main-header-area" id="stickyHeader">
        <div className="container h-100">
          <div className="row h-100 align-items-center">
            <div className="col-12 h-100">
              <div className="main-menu h-100">
                <nav className="navbar h-100">
                  <Link className="navbar-brand" to="/">
                    <img src="/static/img/core-img/testifyMeLOGO1.png" alt="Logo" />
                  </Link>
                  
                  <div className="menu-container">
                    <ul className="navbar-nav ml-auto">
                      <li className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
                        <Link className="nav-link" to="/">Home</Link>
                      </li>
                      <li className={`nav-item ${location.pathname === '/live-update' ? 'active' : ''}`}>
                        <Link className="nav-link" to="/live-update">Live Update</Link>
                      </li>
                      <li className={`nav-item ${location.pathname === '/symptoms' ? 'active' : ''}`}>
                        <Link className="nav-link" to="/symptoms">Symptoms</Link>
                      </li>
                    </ul>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
