import React from "react";
import "../styles/sass/components/_carrousel.scss";

function Carrousel({ media, onClose, onLike }) {
  if (!media) return null;

  // fonction pour récupérer les images depuis public/img
  const img = (name) => process.env.PUBLIC_URL + `/imgProjets/${name}`;

  return (
    <div className="carousel-container">
      <section id="media_modal" className="media_modal">
        {/* Bouton fermeture */}
        <button className="closeModal-buton" onClick={onClose}>
          <img className="closeModal" src={img("exit.png")} alt="Fermer" />
        </button>

        {/* Image principale */}
        <div className="div-media-img">
          <img
            className="media-bg"
            src={process.env.PUBLIC_URL + media.picture}
            alt={media.title}
          />
        </div>

        {/* Détails */}
        <div className="div-media_details">
          <h1 className="carouselPhotosNames">{media.title}</h1>

          {/* Boutons : Voir + Like */}
          <div className="presentation_details-buttons">
            {(() => {
              const isExternal = /^https?:\/\//i.test(media.url || "");
              const isPdf = /\.pdf$/i.test(media.url || "");
              const finalUrl = isExternal
                ? media.url
                : process.env.PUBLIC_URL + (media.url?.startsWith("/") ? media.url : `/${media.url}`);

              return (
                <a
                  href={finalUrl}
                  target={isPdf ? undefined : "_blank"}
                  rel={isPdf ? undefined : "noreferrer"}
                  download={isPdf ? "Definir-les-besoins-pour-une-application-de-soutien-scolaire.pdf" : undefined}
                >
                  <button 
                    className="presentation_details-buttons-first">
                    <img src={img("play.png")} alt="lecture" />
                    <p>{isPdf ? "Télécharger" : "Voir"}</p>
                  </button>
                </a>
              );
            })()}


            <button
              className={`presentation_details-buttons-first like-button_media ${
                media.isLiked ? "liked" : ""
              }`}
              onClick={() => onLike(media.mediaId)}
              aria-pressed={media.isLiked}
            >
              <svg
                className={`thumb-icon ${media.isLiked ? "liked" : ""}`}
                viewBox="0 0 24 24"
                width="22"
                height="22"
              >
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="div-media_description">
          <div className="resume-carousel">
            <p>{media.resume}</p>
          </div>

          {media.tags && (
            <div className="tags">
              <p>
                Tags : <span>{media.tags}</span>
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Carrousel;
