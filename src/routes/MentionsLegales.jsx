import React from 'react';
import { Helmet } from 'react-helmet';

export default function MentionsLegales(){
  return (
    <>
      <Helmet>
        <meta name="robots" content="noindex" />
        <title>Mentions légales - John DOE</title>
      </Helmet>

      <section className="py-5">
        <div className="container">
          <h2 className="text-uppercase mb-4">Mentions légales</h2>
          <div className="accordion" id="legalAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                  Éditeur du site
                </button>
              </h2>
              <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#legalAccordion">
                <div className="accordion-body">
                  John DOE
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                  Hébergeur
                </button>
              </h2>
              <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#legalAccordion">
                <div className="accordion-body">
                  Informations sur l'hébergeur...
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                  Crédits
                </button>
              </h2>
              <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#legalAccordion">
                <div className="accordion-body">
                  Images : Pixabay. Favicon : Flaticon. (Lien: https://pixabay.com & https://www.flaticon.com)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
