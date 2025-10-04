import React from "react";
import Post from "./Post";
import '../styles/global.css';

const PostList = ({ posts, toggleLike }) => (
  <>
    {posts.map((post) => (
      <Post key={post.id} post={post} toggleLike={toggleLike} />
    ))}
  </>
);

export default PostList;