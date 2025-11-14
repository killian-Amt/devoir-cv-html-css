import React from 'react';
import Hero from '../components/Hero';
import PortfolioPreview from './Portfolio'; // on réutilise la page portfolio comme preview

export default function Accueil() {
    return (
        <>
            <Hero />
            <section className="py-5">
                <div className="container">
                    <h2 className="text-uppercase text-center mb-4">À propos</h2>
                    <div className="row">
                        <div className="col-md-6">
                            <h3>Présentation</h3>
                            <p className="hero-intro">
                                Je m'appelle John DOE et je suis développeur web en formation au CEF. 
                                Passionné par les nouvelles technologies et le design interactif, j'aime créer des sites modernes, performants et adaptés aux besoins des utilisateurs. 
                                Curieux et motivé, je cherche constamment à améliorer mes compétences et à relever de nouveaux défis dans le développement web.
                            </p>

                        </div>
                        <div className="col-md-6">
                            <h3>Compétences</h3>
                            <div className="mb-2">HTML</div>
                            <div className="progress mb-3"><div className="progress-bar" role="progressbar" style={{ width: '85%' }} aria-valuenow="85">85%</div></div>
                            <div className="mb-2">CSS / Bootstrap</div>
                            <div className="progress mb-3"><div className="progress-bar" role="progressbar" style={{ width: '80%' }}>80%</div></div>
                            <div className="mb-2">React</div>
                            <div className="progress mb-3"><div className="progress-bar" role="progressbar" style={{ width: '70%' }}>70%</div></div>
                        </div>
                    </div>
                    <div className="text-center mt-4">
                        <a className="btn btn-xl btn-outline-info" href="/files/cv.pdf" download> <i className="bi-download"></i> Téléchargez mon CV</a>
                    </div>
                </div>
            </section>

            <PortfolioPreview />
        </>
    );
}
