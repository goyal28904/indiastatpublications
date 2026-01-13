// src/pages/Home/Index.tsx
import { useState } from "react";
import { Col, Container, Nav, Row, Tab } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import { BiCartDownload, BiUser } from 'react-icons/bi';
import { BsKey } from "react-icons/bs";

import EditMyProfile from "./editMyProfile";
import ChangePassword from "./changePassword";
import Downloads from "./downloads";
import ProfileView from "./myProfile";

const MyProfile: React.FC = () => {
  const [isEditProfile, setIsEditProfile] = useState(false);
  return (
    <>
     <InnerBanner />
     <section className="common-section myprofile-section">
        <Container>
          <Tab.Container id="MyProfile" defaultActiveKey="MyProfile">
            <Row>
              <Col md={3}>
                <Nav variant="MyProfilePills" className="profile-tabs flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="MyProfile"><span className="icon"><BiUser/> </span> My Profile</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="Downloads"><span className="icon"><BiCartDownload/> </span> Downloads</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="ChangePassword"><span className="icon"><BsKey/> </span> Change Password</Nav.Link>
                  </Nav.Item>
                </Nav>
              </Col>
              <Col md={9}>
                <Tab.Content>
                  <Tab.Pane eventKey="MyProfile">
                    {/* <ProfileView />
                    <EditMyProfile /> */}

                    {isEditProfile ? (
                      <EditMyProfile onCancel={() => setIsEditProfile(false)} />
                    ) : (
                      <ProfileView onEdit={() => setIsEditProfile(true)} />
                    )}

                  </Tab.Pane>
                  <Tab.Pane eventKey="Downloads">
                    <Downloads />
                  </Tab.Pane>
                  <Tab.Pane eventKey="ChangePassword">
                    <ChangePassword />
                  </Tab.Pane>
                </Tab.Content>
              </Col>
            </Row>
          </Tab.Container>
        </Container>
      </section>

    </>
  );
};

export default MyProfile;
