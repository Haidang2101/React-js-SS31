import React from "react";
import type  { Post } from "../api/postApi";

interface PostItemProps {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (id: number) => void;
  onToggle: (post: Post) => void;
}

const PostItem: React.FC<PostItemProps> = ({ post, onEdit, onDelete, onToggle }) => {
  return (
    <tr>
      <td>{post.id}</td>
      <td>{post.title}</td>
      <td>
        <img src={post.image} alt="" className="w-10 h-10 object-cover" />
      </td>
      <td>{post.date}</td>
      <td>
        {post.status === "published" ? (
          <span className="text-green-600">Đã xuất bản</span>
        ) : (
          <span className="text-red-600">Ngừng xuất bản</span>
        )}
      </td>
      <td className="space-x-2">
        <button
          onClick={() => onToggle(post)}
          className="px-2 py-1 bg-orange-400 text-white rounded"
        >
          {post.status === "published" ? "Chặn" : "Mở chặn"}
        </button>
        <button
          onClick={() => onEdit(post)}
          className="px-2 py-1 bg-blue-500 text-white rounded"
        >
          Sửa
        </button>
        <button
          onClick={() => post.id && onDelete(post.id)}
          className="px-2 py-1 bg-red-500 text-white rounded"
        >
          Xóa
        </button>
      </td>
    </tr>
  );
};

export default PostItem;
