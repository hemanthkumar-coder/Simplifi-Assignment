import {
  EditOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  HeartOutlined,
  HeartFilled,
  DeleteFilled,
} from "@ant-design/icons";
import { Card, Form, Modal } from "antd";
const { Meta } = Card;

import "./index.css";
import { useState } from "react";

import FormEle from "../Form/Form";

const UserCard = ({ userDetails,handleDelete }) => {
  const [userFormDetails, setUserFormDetails] = useState({
    name: userDetails.name,
    email: userDetails.email,
    website: userDetails.website,
    phone: userDetails.phone,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [form] = Form.useForm();
  const onClickLike = () => {
    setLiked((ps) => !ps);
  };
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = async () => {
    try {
      const values = await form.validateFields(); // validate + get form values
      setUserFormDetails(values);
      setIsModalOpen(false);
    } catch (error) {
      console.log("Validation failed:", error);
    }
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const onClickDelete=()=>{
      handleDelete(userDetails.id)
  }
  return (
    <Card
      className="user-card"
      cover={
        <img
          draggable={false}
          alt={`${userDetails.username}`}
          style={{ height: "200px" }}
          src={`https://api.dicebear.com/9.x/avataaars/svg/seed=${userDetails.username}`}
        />
      }
      actions={[
        liked ? (
          <HeartFilled
            className="icons"
            onClick={onClickLike}
            style={{ color: "red" }}
          />
        ) : (
          <HeartOutlined className="icons" onClick={onClickLike} />
        ),
        <EditOutlined className="icons" onClick={showModal} />,
        <DeleteFilled onClick={onClickDelete} className="icons" />,
      ]}
    >
      <div className="info-container">
        <Meta title={userFormDetails.name} />
        <div className="desc-container">
          <MailOutlined className="icons" />
          <Meta className="text" description={`${userFormDetails.email}`} />
        </div>
        <div className="desc-container">
          <PhoneOutlined className="icons" />
          <Meta className="text" description={`${userFormDetails.phone}`} />
        </div>
        <div className="desc-container">
          <GlobalOutlined className="icons" />
          <Meta className="text" description={`${userFormDetails.website}`} />
        </div>
      </div>
      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <FormEle details={userFormDetails} form={form} />
      </Modal>
    </Card>
  );
};

export default UserCard;
