import React, { useState } from "react";
import { Form, Input, Button } from "antd";
import ReactMarkdown from "react-markdown";
import type { Post } from "../api/postApi";

interface PostFormProps {
  initialData?: Post;
  onSubmit: (post: Post) => void;
}

const PostForm: React.FC<PostFormProps> = ({ initialData, onSubmit }) => {
  const [content, setContent] = useState(initialData?.content || "");

  const onFinish = (values: any) => {
    onSubmit({
      ...values,
      content,
      date: new Date().toISOString().split("T")[0],
      status: initialData?.status ?? "published",
    });
  };

  return (
    <div style={{ padding: 16 }}>
      <Form
        layout="vertical"
        initialValues={{
          title: initialData?.title || "",
          image: initialData?.image || "",
        }}
        onFinish={onFinish}
      >
        <Form.Item label="Tiêu đề" name="title" rules={[{ required: true, message: "Nhập tiêu đề" }]}>
          <Input />
        </Form.Item>

        <Form.Item label="Hình ảnh (URL)" name="image" rules={[{ required: true, message: "Nhập URL ảnh" }]}>
          <Input />
        </Form.Item>

        <Form.Item label="Nội dung (Markdown)">
          <Input.TextArea
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Xuất bản
          </Button>
        </Form.Item>
      </Form>

      <div style={{ marginTop: 24 }}>
        <h3 style={{ fontWeight: "bold" }}>Xem trước:</h3>
        <div style={{ border: "1px solid #ddd", padding: 10, borderRadius: 4 }}>
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default PostForm;
