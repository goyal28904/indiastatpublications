import { Container, Row, Col, Nav, Tab } from "react-bootstrap";
import { BiCartDownload, BiUser } from "react-icons/bi";
import { BsKey } from "react-icons/bs";

import InnerBanner from "../../components/innerBanner/Index";
import ProfileView from "./myProfile";
import Downloads from "./downloads";
import ChangePassword from "./changePassword";

const MyProfile: React.FC = () => {
  return (
    <>
      <InnerBanner />

      <section className="common-section myprofile-section">
        <Container>
          <Tab.Container id="MyProfileTabs" defaultActiveKey="MyProfile">
            <Row>
              {/* Sidebar Tabs */}
              <Col md={3}>
                <Nav variant="pills" className="profile-tabs flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="MyProfile">
                      <span className="icon">
                        <BiUser />
                      </span>
                      My Profile
                    </Nav.Link>
                  </Nav.Item>

                  <Nav.Item>
                    <Nav.Link eventKey="Downloads">
                      <span className="icon">
                        <BiCartDownload />
                      </span>
                      Downloads
                    </Nav.Link>
                  </Nav.Item>

                  <Nav.Item>
                    <Nav.Link eventKey="ChangePassword">
                      <span className="icon">
                        <BsKey />
                      </span>
                      Change Password
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Col>

              {/* Tab Content */}
              <Col md={9}>
                <Tab.Content>
                  <Tab.Pane eventKey="MyProfile">
                    <ProfileView
                      // ProfileView now manages edit mode internally or can use parent callback
                        onProfileUpdate={(profile) =>
                        console.log("Profile updated:", profile)
                      }
                    />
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