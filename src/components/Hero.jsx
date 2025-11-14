import React, { useState } from 'react';
import ModalGithub from './ModalGithub';

export default function Hero() {
    const [open, setOpen] = useState(false);

    return (
        <section
            id="hero"
            className="hero-section text-center text-light d-flex align-items-center"
            style={{
                minHeight: '80vh',
                backgroundImage: 'url(/images/hero-bg.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className="container">

                {/* LOGO TEXTE */}
                <div
                    className="hero-logo mb-4"
                    style={{
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        padding: '8px 18px',
                        background: 'rgba(255,255,255,0.25)',
                        backdropFilter: 'blur(10px)',
                        color: '#fff',
                        borderRadius: '25px',
                        display: 'inline-block',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                    }}
                >
                    John DOE
                </div>

                <h1 className="text-uppercase mb-2">John DOE</h1>
                <h2 className="mb-4">Développeur web</h2>

                <button
                    className="btn btn-lg btn-outline-light btn-hero"
                    onClick={() => setOpen(true)}
                >
                    En savoir plus
                </button>

            </div>

            <ModalGithub show={open} onClose={() => setOpen(false)} />
        </section>
    );
}
