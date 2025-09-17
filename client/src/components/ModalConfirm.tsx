import React from "react";
import { Modal } from "antd";

interface ModalConfirmProps {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ModalConfirm: React.FC<ModalConfirmProps> = ({ show, onClose, onConfirm }) => {
  return (
    <Modal
      title="Xác nhận hành động"
      open={show}
      onOk={onConfirm}
      onCancel={onClose}
      okText="Xác nhận"
      cancelText="Hủy"
    >
      <p>Bạn có chắc muốn thay đổi trạng thái bài viết?</p>
    </Modal>
  );
};

export default ModalConfirm;
