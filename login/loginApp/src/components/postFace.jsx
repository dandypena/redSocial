import React from "react";
import '../styles/global.css';
function PostFace() {
  return (
    <div className="w3-card w3-round w3-white w3-padding">
      <h3>PostFace Example</h3>
      <div className="w3-container">
        <img
          src="https://www.w3schools.com/w3images/avatar2.png"
          alt="Avatar"
          className="w3-left w3-circle w3-margin-right"
          style={{ width: "50px" }}
        />
        <span className="w3-right w3-opacity">1 min</span>
        <h4>Usuario PostFace</h4>
        <p>Este es un post de prueba integrado desde el proyecto PostFace.</p>
        <button className="w3-button w3-theme-d1 w3-margin-bottom">
          <i className="fa fa-thumbs-up"></i> Like
        </button>
        <button className="w3-button w3-theme-d2 w3-margin-bottom">
          <i className="fa fa-comment"></i> Comment
        </button>
      </div>
    </div>
  );
}

export default PostFace;
