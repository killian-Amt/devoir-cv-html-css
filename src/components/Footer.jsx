import React from 'react';

export default function Footer(){
  return (
    <footer className="bg-secondary text-light p-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>John DOE</h5>
            <address>
              8 rue Trousseau<br/>
              75011 Paris<br/>
              <a href="tel:+33614909644" className="text-light">06 14 90 96 44</a><br/>
              <a href="mailto:john.doe@example.com" className="text-light">john.doe@example.com</a>
            </address>
            <div className="socials">
              <a href="https://github.com/github-john-doe" target="_blank" rel="noopener noreferrer nofollow" className="me-2"><i className="bi-github fs-4 social-icon"></i></a>
              <a href="#" target="_blank" rel="noopener noreferrer nofollow" className="me-2"><i className="bi-twitter fs-4 social-icon"></i></a>
              <a href="#" target="_blank" rel="noopener noreferrer nofollow"><i className="bi-linkedin fs-4 social-icon"></i></a>
            </div>
          </div>
          <div className="col-md-4">
            <h6>Navigation</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light">Accueil</a></li>
              <li><a href="/services" className="text-light">Services</a></li>
              <li><a href="/portfolio" className="text-light">Portfolio</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6>Dernières réalisations</h6>
            <ul className="list-unstyled">
              <li><a href="/portfolio" className="text-light">Site vitrine CEF</a></li>
              <li><a href="/portfolio" className="text-light">Blog interactif</a></li>
              <li><a href="/portfolio" className="text-light">Mini e-commerce</a></li>
            </ul>
          </div>
        </div>
        <p className="text-center mt-3 mb-0">&copy; John DOE</p>
      </div>
    </footer>
  );
}
