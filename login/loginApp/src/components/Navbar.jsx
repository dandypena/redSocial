import React from "react";
import '../styles/global.css';

const Navbar = ({ user, onlogout }) => {
  return (
    <div className="w3-top">
      <div className="w3-bar w3-theme-d2 w3-left-align w3-large">
        <span className="w3-bar-item w3-padding-large w3-right">
          {user && (
            <>
              <span className="w3-margin-right">{user}</span>
              <button className="w3-button w3-theme-d4" onClick={onlogout}>
                Logout
              </button>
            </>
          )}
        </span>
      </div>
    </div>
  );
};

export default Navbar;

