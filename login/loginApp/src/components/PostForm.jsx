import React, { useState } from "react";
import '../styles/global.css';
const PostForm = ({ addPost }) => {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addPost({ content });
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <textarea
        className="form-control"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="¿Qué estás pensando?"
        rows={3}
      />
      <button type="submit" className="btn btn-primary mt-2">
        Publicar
      </button>
    </form>
  );
};

export default PostForm;




