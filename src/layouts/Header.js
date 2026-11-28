import React, { useState, useEffect, useRef } from 'react';  
import { HashLink as Link } from 'react-router-hash-link';  
import "../styles/sass/layouts/_header.scss";  


function Header({ totalLikes = 0, onSearchChange }) {  
  const displayLikes = totalLikes || Number(localStorage.getItem("portfolio_global_total")) || 0;
  const [showSearch, setShowSearch] = useState(false); 
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef(null);
  const searchRef = useRef(null);

 

  useEffect(() => {  
    function scrollFunction() {  
      const header = document.getElementById("header_accueil");  
      if (!header) return;  

      if (window.scrollY > 20) {  
        header.style.top = "0";  
        header.style.backgroundColor = "#141414";  
      } else {  
        header.style.background = "linear-gradient(180deg,rgba(0,0,0,.7) 10%,transparent)";  
      }  
    }  

    window.addEventListener("scroll", scrollFunction);  
    return () => window.removeEventListener("scroll", scrollFunction);  
  }, []);  


    useEffect(() => {
      function handleClickOutside(event) {
        if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
          setShowProfileMenu(false);
        }
        if (searchRef.current && !searchRef.current.contains(event.target)) {
          setShowSearch(false);
          onSearchChange && onSearchChange("");
        }
      }

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [onSearchChange]);

    function toggleProfileMenu() {
      setShowProfileMenu(prev => !prev);
    }

    function toggleSearch() {  
      setShowSearch(s => {
        if (s) onSearchChange && onSearchChange("");
        return !s;
      });  
    }
  

  const img = (name) => process.env.PUBLIC_URL + `/imgProjets/${name}`;  

  return (  
    <section className="nav_container">  
      <Link to='/accueil'>  
        <div className="nav_logo">  
          <img src={img("logo.png")} alt="logo" />  
        </div>  
      </Link>  

      <nav className="nav">  
        <ul className="nav_menu">  
          <Link to={'https://github.com/KsoniaK?tab=repositories'} target="_blank">  
            <li className="nav_name">GitHub</li>  
          </Link>  
          <Link to={'mailto:kechiteu@gmail.com'} target="_blank">  
            <li className="nav_name">Mail</li>  
          </Link>  
          <Link to={'tel:0783679676'}>  
            <li className="nav_name">Téléphone</li>  
          </Link>  
        </ul>  

        <div className="nav_profil">  
          <div className={`nav_search ${showSearch ? "open" : ""}`} ref={searchRef}>
            <img
              id="searchingLoupe"
              className="nav_profil-img"
              src={img("search.png")}
              alt="search"
              onClick={toggleSearch}
            />
            {showSearch && (
              <input
                id="search_input"
                type="text"
                name="research"
                autoFocus
                placeholder="Titre, technologie"
                onChange={(e) => onSearchChange(e.target.value)}
              />
            )}
          </div>
  

          <div className="total-likes">  
            <img className="nav_profil-img" src={img("like.png")} alt="likes compteur" />  
            <span>{displayLikes}</span>  
          </div>  

          <div ref={profileMenuRef}>
            <div className="nav_tools" onClick={toggleProfileMenu}>
              <img src={img("imgProfil.jpg")} alt="profil" />
              <img
                className={`nav_tools-img ${showProfileMenu ? "open" : ""}`}
                src={img("more.png")}
                alt="more"
              />
            </div>

            {showProfileMenu && (
              <div className="nav_tools-details open">
                <ul>
                  <li className="tools-li">
                    <img src={img("phone.png")} alt="téléphone" />
                    <Link to={'tel:0783679676'}>07.83.67.96.76</Link>
                  </li>
                  <li className="tools-li">
                    <img src={img("email.png")} alt="email" />
                    <Link to={'mailto:kechiteu@gmail.com'} target="_blank">Mail</Link>
                  </li>
                  <li className="tools-li">
                    <img src={img("github.png")} alt="gitHub" />
                    <Link to={'https://github.com'} target="_blank">GitHub</Link>
                  </li>
                </ul>

                <div className="connexion_nature">
                  <Link to={'/'}>Se déconnecter</Link>
                </div>
              </div>
            )}
          </div>
 
        </div>  
      </nav>  
    </section>  
  );  
}  

export default Header;  
