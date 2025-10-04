import React, { useState } from "react";
import ProfileCard from "./ProfileCard";
import '../styles/global.css';


const SidebarLeft = () => {
  const [open, setOpen] = useState({ groups: false, events: false, photos: false });

  return (
    <div>
      <ProfileCard />
      <br />

      <div className="w3-card w3-round">
        <div className="w3-white">
          <button
            onClick={() => setOpen({ ...open, groups: !open.groups })}
            className="w3-button w3-block w3-theme-l1 w3-left-align"
          >
            <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> Mis Grupos
          </button>
          {open.groups && <div className="w3-container"><p>Some text..</p></div>}

          <button
            onClick={() => setOpen({ ...open, events: !open.events })}
            className="w3-button w3-block w3-theme-l1 w3-left-align"
          >
            <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> Mis Eventos
          </button>
          {open.events && <div className="w3-container"><p>Some other text..</p></div>}

          <button
            onClick={() => setOpen({ ...open, photos: !open.photos })}
            className="w3-button w3-block w3-theme-l1 w3-left-align"
          >
            <i className="fa fa-users fa-fw w3-margin-right"></i> Fotos
          </button>
          {open.photos && (
            <div className="w3-container">
              <div className="w3-row-padding">
                <br />
                <div className="w3-half">
                  <img src="https://www.w3schools.com/w3images/lights.jpg" style={{ width: "100%" }} />
                </div>
                <div className="w3-half">
                  <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: "100%" }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <br />

      <div className="w3-card w3-round w3-white w3-hide-small">
        <div className="w3-container">
          <p>Intereces</p>
          <p>
            <span className="w3-tag w3-small w3-theme-d5">Nuevos</span>
            <span className="w3-tag w3-small w3-theme-d4">Juegos</span>
            <span className="w3-tag w3-small w3-theme-d3">Amigos</span>
          </p>
        </div>
      </div>

      <br />

      <div className="w3-container w3-display-container w3-round w3-theme-l4 w3-border w3-theme-border w3-margin-bottom w3-hide-small">
        <span
          onClick={(e) => (e.currentTarget.parentElement.style.display = "none")}
          className="w3-button w3-theme-l3 w3-display-topright"
        >
          <i className="fa fa-remove"></i>
        </span>
        <p><strong>Hey!</strong></p>
        <p>People are looking at your profile. Find out who.</p>
      </div>
    </div>
  );
};

export default SidebarLeft;



