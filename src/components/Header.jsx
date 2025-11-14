import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Header(){
  const linkClass = ({ isActive }) => "nav-link text-uppercase py-3 px-0 px-lg-3 rounded " + (isActive ? "active-link" : "");
  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-secondary text-light text-uppercase fixed-top" id="mainNav">
        <div className="container">
          <NavLink className="navbar-brand text-light" to="/">John DOE</NavLink>
          <button className="navbar-toggler text-uppercase font-weight-bold bg-primary text-white rounded" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive">
            <i className="bi-list"></i>
          </button>
          <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item mx-0 mx-lg-1"><NavLink to="/portfolio" className={linkClass}>Portfolio</NavLink></li>
              <li className="nav-item mx-0 mx-lg-1"><NavLink to="/services" className={linkClass}>Services</NavLink></li>
              <li className="nav-item mx-0 mx-lg-1"><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
              <li className="nav-item mx-0 mx-lg-1"><NavLink to="/mentions-legales" className={linkClass}>Mentions légales</NavLink></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
