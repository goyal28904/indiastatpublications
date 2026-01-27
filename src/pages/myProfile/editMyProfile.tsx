// src/pages/Home/editMyProfile.tsx
import { useState } from "react";
import { Col, Row, Form, Button } from "react-bootstrap";
import ProfileImg from "@images/avatar.jpg";
import { CameraOutlined } from "@ant-design/icons";

interface Props {
  onCancel: () => void;
}

const EditMyProfile: React.FC<Props> = ({ onCancel }) => {
  const [preview, setPreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="my-profile">
      <Row className="gy-3">
        <Col md={12}>
          <div className="main-title">
            <h2>Edit My Profile</h2>
          </div>
        </Col>

        <Col md={12}>
          <div className="profile-name-img d-flex align-items-center gap-3 border-bottom pb-4 mb-4">
            <div className="profile-img">
              <div className="profile-preview">
                <img
                  src={preview ?? ProfileImg}
                  alt="Profile"
                  className="img-fluid rounded-circle"
                />
              </div>
            </div>

            <div className="upload-img-btn btn btn-primary position-relative overflow-hidden">
              <CameraOutlined /> Upload Image
              <Form.Control
                type="file"
                className="upload-img-input position-absolute top-0 start-0 w-100 h-100 opacity-0"
                accept="image/*"
                onChange={handleImageChange}
              />
            </div>
          </div>
        </Col>

        <Col md={4}>
          <Form.Group className="mb-3" controlId="FullName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control type="text" placeholder="Enter full name" autoFocus />
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group className="mb-3" controlId="MobileNumber">
            <Form.Label>Mobile Number</Form.Label>
            <Form.Control type="text" readOnly placeholder="Mobile Number" />
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group className="mb-3" controlId="EmailId">
            <Form.Label>Email Address</Form.Label>
            <Form.Control type="email" placeholder="Enter email address" />
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group className="mb-3" controlId="Address">
            <Form.Label>Address</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="Enter your address" />
          </Form.Group>
        </Col>

        <Col md={12} className="d-flex gap-2">
          <Button className="btn btn-primary" type="button" onClick={onCancel}>
            Update Profile
          </Button>
          <Button
            className="btn btn-secondary"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default EditMyProfile;