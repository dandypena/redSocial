import React from "react";
import '../styles/global.css';

const FriendRequest = ({ request, onRespond }) => (
  <div className="mb-2">
    <span>{request.name}</span>
    <button
      className="btn btn-success btn-sm mx-1"
      onClick={() => onRespond(request.id, true)}
    >
      Aceptar
    </button>
    <button
      className="btn btn-danger btn-sm"
      onClick={() => onRespond(request.id, false)}
    >
      Rechazar
    </button>
  </div>
);

export default FriendRequest;



