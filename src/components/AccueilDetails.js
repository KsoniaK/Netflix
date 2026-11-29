import { Navigate } from "react-router-dom";
import "../styles/sass/components/_presentationDetails.scss";

function AccueilDetails({ imgAccueil, onInfosClick }) {
  const isExternal = /^https?:\/\//i.test(imgAccueil?.url || "");
  const isPdf = /\.pdf$/i.test(imgAccueil?.url || "");
  const finalUrl = isExternal
    ? imgAccueil.url
    : process.env.PUBLIC_URL + (imgAccueil?.url?.startsWith("/") ? imgAccueil.url : `/${imgAccueil?.url}`);


  // Fonction pour récupérer les images depuis le dossier public
  const img = (name) => process.env.PUBLIC_URL + `/imgProjets/${name}`;

  return (
    <>
      {/* nom */}
      <div className='presentation_details-developpeur-name'>
        <img src={img("p.png")} alt='Logo initial "p"' />
      </div>

      <div>
        {/* titre */}
        <h1>{imgAccueil?.title}</h1>
        {/* résumé */}
        {imgAccueil ? <p className='resume'>{imgAccueil.resume}</p> : <Navigate to="/404" />}
        
        {/* boutons : lecture / infos */}
        <div className='presentation_details-buttons'>
        {/* lecture */}
          <a
            href={finalUrl}
            target={isPdf ? undefined : "_blank"}
            rel={isPdf ? undefined : "noreferrer"}
            download={isPdf ? "Definir-les-besoins-pour-une-application-de-soutien-scolaire.pdf" : undefined}
          >
            <button type="button" className='presentation_details-buttons-first'>
              <img src={img("play.png")} alt='Lecture illustration' />
              <p>{isPdf ? "Télécharger" : "Voir"}</p>
            </button>
          </a>


          {/* infos */}
          <button
            className='presentation_details-buttons-second'
            onClick={onInfosClick}
          >
            <p>Plus d'infos</p>
          </button>
        </div>
      </div>
    </>
  );
}

export default AccueilDetails;
