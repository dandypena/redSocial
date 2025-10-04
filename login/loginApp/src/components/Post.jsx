import React from "react";
import '../styles/global.css';

const Post = ({ post, toggleLike }) => (
  <div className="card mb-3">
    <div className="card-body">
      <h5 className="card-title">{post.user}</h5>
      <p className="card-text">{post.content}</p>
      <button className="btn btn-outline-primary btn-sm" onClick={() => toggleLike(post.id)}>
        Like ({post.likes})
      </button>
    </div>
  </div>
);

export default Post;




