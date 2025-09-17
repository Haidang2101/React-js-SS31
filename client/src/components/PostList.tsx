import React, { useEffect, useState } from "react";
import { Table, Button, Space, Tag } from "antd";
import { getPosts, deletePost, toggleStatus,  } from "../api/postApi";
import type  { Post } from "../api/postApi";

import ModalConfirm from "./ModalConfirm";
import { useNavigate } from "react-router-dom";

const PostList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const navigate = useNavigate();

  const fetchPosts = async () => {
    const res = await getPosts();
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    await deletePost(id);
    fetchPosts();
  };

  const handleToggle = (post: Post) => {
    setSelectedPost(post);
    setShowModal(true);
  };

  const confirmToggle = async () => {
    if (selectedPost) {
      const newStatus = selectedPost.status === "published" ? "blocked" : "published";
      await toggleStatus(selectedPost.id!, newStatus);
      fetchPosts();
      setShowModal(false);
    }
  };

  const columns = [
    {
      title: "STT",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Hình ảnh",
      dataIndex: "image",
      key: "image",
      render: (url: string) => <img src={url} alt="" style={{ width: 40, height: 40 }} />,
    },
    {
      title: "Ngày viết",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) =>
        status === "published" ? <Tag color="green">Đã xuất bản</Tag> : <Tag color="red">Ngừng xuất bản</Tag>,
    },
    {
      title: "Chức năng",
      key: "actions",
      render: (_: unknown, record: Post) => (
        <Space>
          <Button type="default" onClick={() => handleToggle(record)}>
            {record.status === "published" ? "Chặn" : "Mở chặn"}
          </Button>
          <Button type="primary" onClick={() => navigate(`/edit-post/${record.id}`)}>
            Sửa
          </Button>
          <Button danger onClick={() => record.id && handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <h1 style={{ fontSize: 20, fontWeight: "bold" }}>Danh sách bài viết</h1>
        <Button type="primary" onClick={() => navigate("/add-post")}>
          Thêm mới bài viết
        </Button>
      </div>

      <Table rowKey="id" dataSource={posts} columns={columns} />

      <ModalConfirm
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={confirmToggle}
      />
    </div>
  );
};

export default PostList;
