// src/pages/Home/Index.tsx
import { Col, Row } from "react-bootstrap";
import ProfileImg from "@images/avatar.jpg";
import { BsPencil } from "react-icons/bs";


interface Props {
  onEdit: () => void;
}

// const ProfileView: React.FC = () => {
const ProfileView: React.FC<Props> = ({ onEdit }) => {
  return (
    <>
      <div className="my-profile">          
        <Row className="gy-3">
          <Col md={12}>
            <div className="main-title">
              <h2>My Profile</h2>
            </div>
          </Col>
          <Col md={12}>
              <div className="rofile-name-img d-flex align-items-center gap-3 border-bottom pb-4 mb-4">
                <div className="profile-img">
                  <img src={ProfileImg} alt="" />
                </div>
                <div className="profile-name">
                  <h4>Mahendra Sharma</h4>
                  <button className="btn btn-primary" onClick={onEdit}><BsPencil /> Edit Profile</button>
                </div>
              </div>
          </Col>
          <Col md={4}>
            <div className="input-group-view">
              <h6>Mobile Number</h6> 
              <p>+91 - 9876543210</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="input-group-view">
              <h6>Email Address</h6> 
              <p>mahendrasharma@gmail.com</p>
            </div>
          </Col>
          <Col md={12}>
            <div className="input-group-view">
              <h6>Address</h6> 
              <p>271, Second Floor, Mahaveer Nagar 2, Maharani Farm, Durgapura, Jaipur, Rajasthan - 302018</p>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default ProfileView;
