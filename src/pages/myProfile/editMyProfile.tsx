// src/pages/Home/Index.tsx
import { useState } from "react";
import { Col, Row, Form, Button } from "react-bootstrap";
import ProfileImg from "@images/avatar.jpg";
import { CameraOutlined } from "@ant-design/icons";

interface Props {
  onCancel: () => void;
}

// const EditMyProfile: React.FC = () => {
const EditMyProfile: React.FC<Props> = ({ onCancel }) => {
  // const [preview, setPreview] = useState(null);
  const [preview, setPreview] = useState<string | null>(null);

  // const handleImageChange = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     setPreview(URL.createObjectURL(file));
  //   }
  // };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <>
     <div className="my-profile">          
        <Row className="gy-3">
          <Col md={12}>
            <div className="main-title">
              <h2>Edit My Profile</h2>
            </div>
          </Col>
          <Col md={12}>
            <div className="rofile-name-img d-flex align-items-center gap-3 border-bottom pb-4 mb-4">
                <div className="profile-img">
                  <div className="profile-preview">
                  {/* <img src={preview || ProfileImg} alt="Profile" /> */}
                  <img src={preview ?? ProfileImg} alt="Profile" />
                </div>
                </div>
                <div className="upload-img-btn btn btn-primary">
                  <CameraOutlined /> Upload Image
                  <Form.Control type="file" className="upload-img-input" accept="image/*" onChange={handleImageChange} />
                </div>
              </div>
          </Col>
          <Col md={4}>
            <Form.Group className="mb-3" controlId="FullName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="" autoFocus />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group className="mb-3" controlId="MobileNumber">
              <Form.Label>Mobile Number</Form.Label>
              <Form.Control type="number" readOnly placeholder="" />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group className="mb-3" controlId="EmailId">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" placeholder="" />
            </Form.Group>
          </Col>
          <Col md={12}>
            <Form.Group className="mb-3" controlId="Address">
              <Form.Label>Address</Form.Label>
              <Form.Control as="textarea" rows={3} />
            </Form.Group>
          </Col>
          <Col md={12}>
            <Button className="btn btn-primary" onClick={onCancel}>Update Profile</Button>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default EditMyProfile;