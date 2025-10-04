import { useState } from "react";
import '../styles/global.css';

let CommentForm = ({ onAddComment }) => {
    let [comment, setComment] = useState("");
    let getComment = (e) => {
        setComment(e.target.value)
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (comment.trim() !== "") {
            onAddComment(comment);
            setComment("");
        }
    }
    return (
        <div>
            <form className="comentarios" onSubmit={handleSubmit}>
                <textarea className="form-control" 
                placeholder="Comenta algo..."
                value={comment}
                onChange={getComment}
                /> 
                <br />
                <button className="btn btn-secondary" type="submit">Comentar</button>
            </form>
        </div>
    )
};

export default CommentForm;