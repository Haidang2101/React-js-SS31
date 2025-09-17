import React, { useEffect, useState } from "react";
import { getPostById, updatePost } from "../api/postApi";
import type { Post } from "../api/postApi";

import { useNavigate, useParams } from "react-router-dom";
import PostForm from "../components/PostForm";

const EditPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      if (id) {
        const res = await getPostById(Number(id));
        setPost(res.data);
      }
    };
    fetchPost();
  }, [id]);

  const handleSubmit = async (updatedPost: Post) => {
    if (id) {
      await updatePost(Number(id), updatedPost);
      navigate("/list-post");
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: 20, fontWeight: "bold", padding: 16 }}>Chỉnh sửa bài viết</h1>
      {post && <PostForm initialData={post} onSubmit={handleSubmit} />}
    </div>
  );
};

export default EditPost;
