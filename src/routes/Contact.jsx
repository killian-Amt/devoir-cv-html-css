import React, { useState } from 'react';

export default function Contact(){
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // validation basique : tous les champs requis sont gérés via required sur inputs
    setSent(true);
  };

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-uppercase text-center mb-4">Me contacter</h2>
        <div className="row">
          <div className="col-md-4">
            <h3>Coordonnées</h3>
            <p>8 rue Trousseau<br/>75011 Paris<br/>06 14 90 96 44<br/>john.doe@example.com</p>
          </div>
          <div className="col-md-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Nom *</label>
                <input type="text" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email *</label>
                <input type="email" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Téléphone *</label>
                <input type="tel" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Sujet *</label>
                <input type="text" className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Message *</label>
                <textarea className="form-control" rows="4" required></textarea>
              </div>
              <button className="btn btn-info text-light" type="submit">Envoyer</button>
              {sent && <div className="alert alert-success mt-3">Message envoyé (simulation)</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
