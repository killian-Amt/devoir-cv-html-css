import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

export default function ModalGithub({ show, onClose }) {
  const [data, setData] = useState(null);
  const username = "github-john-doe";

  useEffect(() => {
    if (!show) return;

    fetch(`https://api.github.com/users/${username}`)
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error(err));
  }, [show]);

  if (!show) return null;

  return (
    <>
      {/* BACKDROP NOIR SEMI-OPAQUE */}
      <div
        className="modal-backdrop fade show"
        style={{
          backgroundColor: "rgba(0,0,0,0.7)",
          zIndex: 1040
        }}
      ></div>

      {/* MODALE */}
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        role="dialog"
        style={{ zIndex: 1050 }}
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content" style={{ backdropFilter: "blur(4px)" }}>
            <div className="modal-header">
              <h5 className="modal-title">Profil GitHub</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>

            <div className="modal-body text-center">
              {data ? (
                <>
                  <img
                    src={data.avatar_url}
                    alt={data.login}
                    style={{ width: 90, borderRadius: "50%", marginBottom: 15 }}
                  />
                  <h4>{data.name || data.login}</h4>
                  <p className="text-muted">{data.bio}</p>

                  <p>
                    <strong>Repos :</strong> {data.public_repos} <br />
                    <strong>Followers :</strong> {data.followers}
                  </p>

                  <a
                    href={data.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Voir sur GitHub
                  </a>
                </>
              ) : (
                <p>Chargement…</p>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Fermer
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

ModalGithub.propTypes = {
  show: PropTypes.bool,
  onClose: PropTypes.func
};
