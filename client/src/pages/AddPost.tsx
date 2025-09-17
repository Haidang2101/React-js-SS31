import React from "react";
import { createPost,  } from "../api/postApi";
import type { Post } from "../api/postApi";

import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";

const AddPost: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = async (post: Post) => {
    await createPost(post);
    navigate("/list-post");
  };

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: "bold", padding: 16 }}>Thêm mới bài viết</h1>
      <PostForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddPost;
