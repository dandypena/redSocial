import React from "react";
import FriendRequest from "./FriendRequest";
import '../styles/global.css';

const SidebarRight = ({ friendRequests, handleFriendRequest }) => (
  <div>
    <h4>Solicitudes de amistad</h4>
    {friendRequests.map((req) => (
      <FriendRequest
        key={req.id}
        request={req}
        onRespond={(id, accepted) => handleFriendRequest(id, accepted)}
      />
    ))}
  </div>
);

export default SidebarRight;
