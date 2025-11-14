import React from 'react';

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Site vitrine CEF",
      description: "J'ai conçu un site vitrine pour présenter une formation au CEF, en mettant l'accent sur le design responsive et une navigation claire.",
      img: "/images/portfolio/projet1.png",
      link: "#"
    },
    {
      id: 2,
      title: "Blog interactif",
      description: "J'ai développé un blog interactif avec React, permettant la publication, la modification et la suppression d'articles facilement.",
      img: "/images/portfolio/projet2.png",
      link: "#"
    },
    {
      id: 3,
      title: "Portfolio personnel",
      description: "J'ai créé mon propre portfolio pour mettre en avant mes projets et compétences en développement web, avec un design moderne et dynamique.",
      img: "/images/portfolio/projet3.png",
      link: "#"
    },
    {
      id: 4,
      title: "Mini e-commerce",
      description: "J'ai développé une petite boutique en ligne avec panier et gestion des produits, pour pratiquer le front-end et la logique e-commerce.",
      img: "/images/portfolio/projet4.png",
      link: "#"
    },
    {
      id: 5,
      title: "Application ToDo",
      description: "J'ai réalisé une application de gestion de tâches pour améliorer mes compétences en React et en manipulation d'état complexe.",
      img: "/images/portfolio/projet5.png",
      link: "#"
    },
    {
      id: 6,
      title: "Page de quiz interactif",
      description: "J'ai développé une page de quiz interactif avec des animations et un score final, pour rendre l'expérience utilisateur plus ludique.",
      img: "/images/portfolio/projet6.png",
      link: "#"
    }
  ];

  return (
    <section className="py-5" id="portfolio">
      <div className="container">
        <h2 className="text-uppercase text-center mb-4">Portfolio</h2>
        <div className="row">
          {projects.map((project) => (
            <article key={project.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 project-card">
                <img src={project.img} className="card-img-top" alt={project.title} />
                <div className="card-body">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.description}</p>
                  <a href={project.link} className="btn btn-info text-light">
                    Voir le projet
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
