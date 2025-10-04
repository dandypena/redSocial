import React, { useState } from "react";
import Navbar from "../components/Navbar";
import SidebarLeft from "../components/SidebarLeft";
import SidebarRight from "../components/SidebarRight";
import PostForm from "../components/PostForm";
import PostList from "../components/PostList";
import Footer from "../components/footer";
import { initialPosts, initialFriendRequests } from "../data/mockData";
import PostFace from "../components/postFace";
import '../styles/global.css';

function Dashboard({ user, onlogout }) {
  const [posts, setPosts] = useState(initialPosts);
  const [friendRequests, setFriendRequests] = useState(initialFriendRequests);

  const addPost = ({ content, images = [] }) => {
    if (!content.trim()) return;
    const newPost = {
      id: Date.now(),
      user: user || "You",
      avatar: "https://www.w3schools.com/w3images/avatar3.png",
      time: "Just now",
      content: content.trim(),
      images,
      likes: 0,
    };
    setPosts([newPost, ...posts]);
  };

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, likes: (p.likes || 0) + 1 } : p
      )
    );
  };

  const handleFriendRequest = (id) => {
    setFriendRequests((prev) => prev.filter((r) => r.id !== id));
    // Si quieres usar "accepted", agrégalo como segundo parámetro y úsalo aquí
  };

  return (
    <div className="w3-theme-l5">
      <Navbar user={user} onlogout={onlogout} />
      <div
        className="w3-container w3-content"
        style={{ maxWidth: "1400px", marginTop: "80px" }}
      >
        <div className="w3-row">
          {/* Sidebar Izquierdo */}
          <div className="w3-col m3">
            <SidebarLeft />
          </div>

          {/* Feed principal */}
          <div className="w3-col m7">
            <PostForm addPost={addPost} />
            <PostList posts={posts} toggleLike={toggleLike} />
            <h4>Post destacado (PostFace):</h4>
            <PostFace />
          </div>

          {/* Sidebar Derecho */}
          <div className="w3-col m2">
            <SidebarRight
              friendRequests={friendRequests}
              handleFriendRequest={handleFriendRequest}
            />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
