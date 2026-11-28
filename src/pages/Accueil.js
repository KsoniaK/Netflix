import React, { useState, useEffect, useRef } from 'react';
import '../styles/sass/pages/_accueil.scss';
import data from "../data/data.json";
import Header from '../layouts/Header';
import AccueilDetails from '../components/AccueilDetails';
import Categories from '../components/Categories';
import Carrousel from '../components/Carrousel';
import Footer from '../layouts/Footer';
import { db } from '../firebase';
import { doc, getDoc, setDoc, updateDoc, increment } from 'firebase/firestore';


function Accueil() {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [medias, setMedias] = useState([]);
  const [imgAccueil, setImgAccueil] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const totalLikes = medias.reduce((sum, m) => sum + (Number(m.like) || 0), 0);

  const img = (name) => process.env.PUBLIC_URL + `/imgProjets/${name}`;

  // image d'accueil aléatoire
  useEffect(() => {
    setImgAccueil(
      data.projets.medias[
        Math.floor(Math.random() * data.projets.medias.length - 1)
      ]
    );
  }, []);

  // chargement des médias + récupération du compteur global unique + état local du visiteur
  useEffect(() => {
    const savedLikes = JSON.parse(localStorage.getItem("portfolio_likes")) || [];

    const initial = data.projets.medias.map((m) => {
      let tagsNormalized = [];

      if (m.tags == null) {
        tagsNormalized = [];
      } else if (Array.isArray(m.tags)) {
        tagsNormalized = m.tags.map(t => String(t).trim());
      } else if (typeof m.tags === "string") {
        tagsNormalized = m.tags.split(/[,;|]/).map(t => String(t).trim()).filter(Boolean);
        if (tagsNormalized.length === 0) {
          tagsNormalized = m.tags.split(/\s+/).map(t => String(t).trim()).filter(Boolean);
        }
      } else if (typeof m.tags === "object") {
        try {
          const values = Object.values(m.tags).map(v => String(v).trim()).filter(Boolean);
          if (values.length > 0) {
            tagsNormalized = values;
          } else {
            tagsNormalized = Object.keys(m.tags).map(k => String(k).trim()).filter(Boolean);
          }
        } catch (e) {
          tagsNormalized = [];
        }
      }

      return {
        ...m,
        isLiked: savedLikes.includes(String(m.mediaId)), // Retient uniquement les clics de CE navigateur
        like: 0,
        tags: tagsNormalized
      };
    });

    setMedias(initial);

    // 1 SEULE requête pour récupérer le compteur total du portfolio
    async function loadGlobalCounter() {
      try {
        const docRef = doc(db, "stats", "portfolio");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const total = Number(docSnap.data().totalLikes) || 0;
          localStorage.setItem("portfolio_global_total", String(total));
          setMedias(prev =>
            prev.map((m, idx) => (idx === 0 ? { ...m, like: total } : m))
          );
        } else {
          // Crée le compteur à 0 dans Firestore s'il n'existe pas encore
          await setDoc(docRef, { totalLikes: 0 });
        }
      } catch (e) {
        console.error("Erreur lecture Firebase :", e);
      }
    }


    loadGlobalCounter();
  }, []);

  const sliderRef = useRef(null);
  const scrollAmount = 440;

  const HandleScrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= scrollAmount;
    }
  };

  const HandleScrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += scrollAmount;
    }
  };

  const OpenModalCarousel = (mediaId) => {
    const index = medias.findIndex(m => m.mediaId === mediaId);
    if (index !== -1) setSelectedMedia(index);
  };

  const CloseModalCarousel = () => setSelectedMedia(null);

  const HandleLike = async (mediaId) => {
    const idStr = String(mediaId);
    const targetMedia = medias.find(m => String(m.mediaId) === idStr);
    if (!targetMedia) return;

    const alreadyLiked = targetMedia.isLiked === true;
    const delta = alreadyLiked ? -1 : 1;
    const newGlobalTotal = Math.max(0, totalLikes + delta);

    // 1. Mise à jour immédiate à l'écran + sauvegarde locale
    setMedias(prev => {
      const updated = prev.map(m => {
        if (String(m.mediaId) !== idStr) return m;
        return {
          ...m,
          isLiked: !alreadyLiked,
          like: Math.max(0, Number(m.like || 0) + delta)
        };
      });

      const likedIds = updated.filter(m => m.isLiked).map(m => String(m.mediaId));
      localStorage.setItem("portfolio_likes", JSON.stringify(likedIds));
      localStorage.setItem("portfolio_global_total", String(newGlobalTotal));
      return updated;
    });

    // 2. Mise à jour permanente dans Firebase Firestore
    try {
      const docRef = doc(db, "stats", "portfolio");
      await updateDoc(docRef, {
        totalLikes: increment(delta)
      });
    } catch (e) {
      console.error("Erreur mise à jour Firebase :", e);
    }
  };






  const q = (searchValue || "").trim().toLowerCase();
  const filteredMedias = medias.filter(m => {
    if (!q) return true;
    const title = String(m.title || "").toLowerCase();
    const resume = String(m.resume || "").toLowerCase();
    const tags = (m.tags || []).join(" ").toLowerCase();
    return title.includes(q) || resume.includes(q) || tags.includes(q);
  });

  return (
    <>
      <header id="header_accueil" className='header_accueil'>
        <Header totalLikes={totalLikes} onSearchChange={setSearchValue} />
      </header>

      <main className='main'>
        <section className='presentation'>
          <div className='presentation-bg'>
            <img
              className='presentation-bg presentation-bg-img'
              src={process.env.PUBLIC_URL + imgAccueil?.picture}
              alt='illustration accueil'
            />
            <div className='presentation_details'>
              <article>
                <AccueilDetails
                  imgAccueil={imgAccueil}
                  onInfosClick={() => {
                    const index = medias.findIndex(m => m.mediaId === imgAccueil.mediaId);
                    setSelectedMedia(index);
                  }}
                />
              </article>
            </div>
          </div>
        </section>

        <div className='presentation_replay-infos'>
          <span>{imgAccueil?.tags}</span>
        </div>

        <div className='categories-container'>
          <h2>Projets</h2>
          {filteredMedias.length === 0 ? (
            <div className="no-results">
              <h3>Aucun projet ne correspond à votre recherche 🧐</h3>
            </div>
          ) : (
            <section className='categories'>
              <div className='carousel-arrow left' onClick={HandleScrollLeft}>
                <img src={img("left-arrow.png")} alt='précédent' />
              </div>

              <section id="slider" ref={sliderRef} className="slider">
                <Categories medias={filteredMedias} onMediaClick={OpenModalCarousel} />
              </section>

              <div className='carousel-arrow right' onClick={HandleScrollRight}>
                <img src={img("right-arrow.png")} alt='suivant' />
              </div>
            </section>
          )}
        </div>

        {selectedMedia !== null && (
          <Carrousel
            media={medias[selectedMedia]}
            onClose={CloseModalCarousel}
            onLike={HandleLike}
          />
        )}
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default Accueil;
