import React from 'react';

export default function Services(){
  const services = [
    {title: 'Site vitrine', desc: 'Création de site responsive'},
    {title: 'E-commerce', desc: 'Boutique en ligne avec paiement'},
    {title: 'Intégration', desc: 'Intégration HTML/CSS/JS'}
  ];

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-uppercase text-center mb-4">Services</h2>
        <div className="row">
          {services.map((s, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card h-100 service-card">
                <div className="card-body">
                  <h5 className="card-title">{s.title}</h5>
                  <p className="card-text">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
