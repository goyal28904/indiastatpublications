// src/pages/Home/Index.tsx
import { Col, Row, Form, Button } from "react-bootstrap";

const Downloads: React.FC = () => {

  return (
    <>
     <div className="my-profile">          
        <Row>
          <Col md={12}>
            <div className="main-title">
              <h2>Change Password</h2>
            </div>
          </Col>
          <Col md={7}>
          <Row>
            <Col md={12}>   
              <Form>
                <Form.Group className="mb-3" controlId="CurrentPassword">
                  <Form.Label>Current Password</Form.Label>
                  <Form.Control type="password" placeholder="" />
                </Form.Group> 
              </Form>
            </Col>
            <Col md={12}>   
              <Form>
                <Form.Group className="mb-3" controlId="NewPassword">
                  <Form.Label>New Password</Form.Label>
                  <Form.Control type="password" placeholder="" />
                </Form.Group> 
              </Form>
            </Col>
            <Col md={12}>   
              <Form>
                <Form.Group className="mb-3" controlId="ConfirmPassword">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control type="password" placeholder="" />
                </Form.Group> 
              </Form>
            </Col>
            <Col md={12}>
              <Button className="btn btn-primary">Update Password</Button>
            </Col>
          </Row>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Downloads;