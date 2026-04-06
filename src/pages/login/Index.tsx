// src/pages/Home/Index.tsx
import React,{ useState } from "react";
import { Form } from "react-bootstrap";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Link } from "react-router-dom";
import { login, signup } from "../../api/authService";

interface LoginModalProps {
  show: boolean;
  handleClose: () => void;
  handleOpen: () => void; // 👈 ADD THIS
}

const Login: React.FC<LoginModalProps> = ({ show, handleClose, handleOpen, }) =>{
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  //const [error, setError] = useState<string | null>(null);

  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);

  const [showSecondModal, setShowSecondModal] = useState(false);

  const openSecondModal = () => {
    handleClose();             // close first
    setShowSecondModal(true);  // open second
  };

  const backToFirstModal = () => {
    setShowSecondModal(false); // close second
    handleOpen();              // reopen first
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await login({ email, password });

      // ✅ SAVE TOKEN
      localStorage.setItem("token", response.data.data.accessToken);

      // ✅ SAVE USER ID (THIS WAS MISSING)
      localStorage.setItem("user_id", response.data.data.id.toString());

      // ✅ NOTIFY APP
      window.dispatchEvent(new Event("userLoggedIn"));

      handleClose();
      alert("Login successful");
    } catch (err: any) {
      console.error("Login error:", err);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (signupPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setSignupLoading(true);

    try {
      await signup({
        email: signupEmail,
        password: signupPassword,
      });

      alert("Signup successful");
      setShowSecondModal(false);
      handleOpen(); // back to login
    } catch (err: any) {
      console.error("Signup error:", err.response.data.errors.Password[0] || err);
      // setError(err.response?.data?.errors.Password[0] || "Signup failed");
      alert(err.response.data.errors.Password[0]);
    } finally {
      setSignupLoading(false);
    }
  };

  const [activeType, setActiveType] = useState<"student" | "institution">("student");
  
  return (
    <>
      <Modal className="common-modal login-modal" show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Login</Modal.Title>
        </Modal.Header>
        <Modal.Body>          
            <h5>Continue with</h5>
            <ul className="login-type">
              <li>
                <Button className={activeType === "student" ? "active" : ""} onClick={() => setActiveType("student")}>
                  <span className="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" version="1.1" x="0" y="0" viewBox="0 0 682.667 682.667"><g><defs><clipPath clipPathUnits="userSpaceOnUse"><path d="M0 512h512V0H0Z" fill="currentColor" opacity="1" data-original="currentColor"></path></clipPath><clipPath id="b" clipPathUnits="userSpaceOnUse"><path d="M0 512h512V0H0Z" fill="currentColor" opacity="1" data-original="currentColor"></path></clipPath></defs><g clip-path="url(#a)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)"><path d="M0 0v-39.827" transform="translate(125.751 47.316)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="M0 0v-39.827" transform="translate(386.2 47.316)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path></g><path d="M0 0v-52.593" transform="matrix(1.33333 0 0 -1.33333 135.393 97.01)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><g clip-path="url(#b)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)"><path d="M0 0v-15.021C0-28.468 10.901-39.37 24.35-39.37h341.529c13.447 0 24.349 10.902 24.349 24.349v72.439c0 30.535-20.125 57.417-49.423 66.019l-31.109 9.132-114.582-68.087-114.575 68.083-31.111-9.131C20.127 114.834 0 87.951 0 57.414V35.062" transform="translate(60.878 46.86)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="m0 0-69.704 45.528c0-29.129-8.456-57.632-24.341-82.048l-20.537-31.567" transform="translate(370.574 179.429)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="m0 0 69.705 45.528c0-29.129 8.455-57.632 24.34-82.048l20.538-31.567" transform="translate(141.41 179.429)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="M0 0v-22.646c0-9.086-7.366-16.453-16.453-16.453h-16.338v-26.904c0-6.875 5.573-12.448 12.448-12.448 2.169 0 3.934-1.699 4.071-3.864 2.625-41.617 37.188-74.562 79.466-74.562h.001c42.279 0 76.842 32.945 79.467 74.562.137 2.165 1.901 3.864 4.07 3.864 6.875 0 12.449 5.573 12.449 12.448v26.904h-16.338c-9.087 0-16.453 7.367-16.453 16.453V0" transform="translate(192.797 385.613)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="M0 0v-17.691l.033.021" transform="translate(211.081 242.627)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="M0 0v17.651" transform="translate(300.87 224.953)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="m0 0-29.372 3.634a146.239 146.239 0 0 1-35.901-.001l-66.333-8.208-17.854-2.209v-37.517c0-3.652 2.663-6.675 6.151-7.253a7.415 7.415 0 0 1 1.209-.107H47.485c.403 0 .794.041 1.178.102 3.504.566 6.184 3.595 6.184 7.258v37.517L36.958-4.571l-2.103.259" transform="translate(303.299 437.274)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="M0 0v39.201" transform="translate(351.962 346.515)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="m0 0 .016-39.206" transform="translate(159.99 385.72)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="m0 0 51.376 8.75c8.778 1.495 9.634 13.771 1.148 16.469l-152.1 48.379a8.493 8.493 0 0 1-5.15 0l-152.101-48.379c-8.485-2.698-7.629-14.974 1.149-16.469l51.39-8.752" transform="translate(358.127 430.492)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="m0 0-10.133-59.476c-.957-5.614 3.368-10.738 9.064-10.738H32.88c5.694 0 10.019 5.124 9.063 10.738L31.811 0" transform="translate(85.64 357.734)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="M0 0a8.034 8.034 0 0 1-8.034 8.034h-15.743A8.034 8.034 0 0 1-31.811 0v-20.881H0Z" transform="translate(117.45 378.615)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path><path d="M0 0c-11.784-2.595-24.698-4.033-38.247-4.033-13.55 0-26.463 1.438-38.247 4.033" transform="translate(294.24 180.847)" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-dasharray="none" stroke-opacity="" data-original="currentColor"></path></g></g></svg>
                  </span> 
                  <p>Login as Student</p>
                </Button>
                </li>
              <li>
                <Button className={activeType === "institution" ? "active" : ""} onClick={() => setActiveType("institution")}>
                  <span className="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" version="1.1" x="0" y="0" viewBox="0 0 512 512"><g><path d="M119.828 184.744h-78.6a8 8 0 0 0-8 8v28.858a8 8 0 0 0 8 8h78.6a8 8 0 0 0 8-8v-28.858a8 8 0 0 0-8-8zm-8 28.859h-62.6v-12.858h62.6zm183.793 17.365h86.04a8 8 0 0 0 8-8v-31.59a8 8 0 0 0-8-8h-86.04a8 8 0 0 0-8 8v31.59a8 8 0 0 0 8 8zm8-31.59h70.04v15.59h-70.04zm-183.793 52.385h-78.6a8 8 0 0 0-8 8v117.904a8 8 0 0 0 8 8h78.601a8 8 0 0 0 8-8V259.763a8 8 0 0 0-8.001-8zm-8 39.3h-23.3v-23.301h23.3zm-23.3 16h23.3v23.3h-23.3zm-16 23.3h-23.3v-23.3h23.3zm0-62.6v23.301h-23.3v-23.301zm-23.3 78.6h23.3v23.304h-23.3zm39.3 23.304v-23.304h23.3v23.304zm322.64-113.451V158.47a8 8 0 0 0-8-8H282.112v-35.271a8 8 0 0 0-8-8H256.57V87.11a8 8 0 0 0-8-8h-30.987V67.718h43.76a8 8 0 0 0 6.599-12.522l-9.156-13.362 9.155-13.361a8 8 0 0 0-6.599-12.522h-43.768c-.09-4.34-3.63-7.832-7.992-7.832a8 8 0 0 0-8 8V79.11h-30.987a8 8 0 0 0-8 8v20.089h-17.541a8 8 0 0 0-8 8v35.271H16a8 8 0 0 0-8 8v274.137a8 8 0 0 0 8 8H268.658c21.793 37.786 62.617 63.274 109.282 63.274 69.509 0 126.06-56.55 126.06-126.06 0-58.011-39.393-106.987-92.832-121.605zM242.49 46.356l3.674 5.362h-28.581V31.951h28.58l-3.673 5.361a8.002 8.002 0 0 0 0 9.044zM24 166.47h113.056v258.137H24zm371.168 0v86.475a126.526 126.526 0 0 0-17.228-1.182H299.34a8 8 0 0 0-8 8v26.542a127.481 127.481 0 0 0-9.228 9.712V166.47zm-78.629 101.293a126.338 126.338 0 0 0-9.199 5.675v-5.675zM178.597 95.11h61.974v12.089h-61.974zm56.121 329.496H184.45v-80.86c0-3.781 3.946-6.977 8.617-6.977h33.034c4.671 0 8.617 3.195 8.617 6.977zm16 0v-80.86c0-12.669-11.043-22.977-24.617-22.977h-33.034c-13.574 0-24.617 10.308-24.617 22.977v80.86h-15.394V123.199h113.056v196.489c-9.085 17.405-14.231 37.178-14.231 58.133 0 16.524 3.201 32.312 9.007 46.785zm127.222 63.275c-60.687 0-110.059-49.372-110.059-110.06 0-60.687 49.372-110.059 110.059-110.059S488 317.135 488 377.821c0 60.688-49.373 110.06-110.06 110.06zm91.316-96.443-5.492-3.17v-37.826a7.942 7.942 0 0 0-.11-1.508 7.92 7.92 0 0 0-.414-1.522 8.004 8.004 0 0 0-5.571-4.923l-82.421-21.894a8.009 8.009 0 0 0-4.107 0l-82.57 21.934a7.999 7.999 0 0 0 0 15.462l20.164 5.356V402.3a8 8 0 0 0 6.561 7.869 2274.144 2274.144 0 0 1 23.866 4.514c16.699 3.229 25.366 4.842 34.034 4.842 8.667 0 17.334-1.613 34.033-4.842 6.36-1.229 14.274-2.76 23.866-4.514a8 8 0 0 0 6.561-7.869v-38.952l10.11-2.685v27.606l-5.491 3.17a8 8 0 0 0-4 6.929v28.949a7.997 7.997 0 0 0 4.427 7.157 7.996 7.996 0 0 0 8.381-.764l4.684-3.521 4.683 3.521a7.999 7.999 0 0 0 12.808-6.394v-28.949a8.01 8.01 0 0 0-4.002-6.929zm-96.061-54.834 51.409 13.656-51.409 13.655-51.409-13.655zm48.46 59.04c-6.778 1.266-12.578 2.387-17.464 3.331-30.997 5.992-30.997 5.992-61.993 0-4.886-.944-10.686-2.065-17.464-3.331v-28.045l46.407 12.327a8.009 8.009 0 0 0 4.107 0l46.406-12.326v28.044zm35.601 16.674a8.043 8.043 0 0 0-2.983 0v-9.332l1.492-.861 1.491.861zM209.584 157.32c-28.491 0-51.671 23.18-51.671 51.671s23.18 51.67 51.671 51.67 51.671-23.179 51.671-51.67-23.18-51.671-51.671-51.671zm0 87.343c-19.669 0-35.671-16.002-35.671-35.671s16.002-35.671 35.671-35.671 35.671 16.002 35.671 35.671-16.002 35.671-35.671 35.671zm8-59.359v23.688a8 8 0 0 1-8 8h-14.509a8 8 0 0 1 0-16h6.509v-15.688a8 8 0 0 1 16 0z" fill="currentColor" opacity="1" data-original="currentColor"></path></g></svg>
                  </span> 
                  <p>Login as Institutions</p>
                </Button>
              </li>
            </ul>      
            <form onSubmit={handleLogin}>     
              <Form.Group className="mb-3" controlId="EmailId">
                <Form.Label>Email Address</Form.Label>
                <Form.Control type="email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus />
              </Form.Group> 
              <Form.Group className="mb-3" controlId="Password">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required />
              </Form.Group> 
              <div className="w-100 text-end mb-3">
                <Link to="">Forgot Password?</Link>
              </div>
              <div className="w-100 text-center mb-3">
                <Button className="w-100" variant="primary" type="submit" disabled={loading}>
                  {loading ? "Logging in..." : "Sign In"}                
                </Button>
              </div>
            </form>
            <div className="w-100 text-center mb-3">
              <p>Don't have account ? 
                <Link to="" onClick={(e) => { e.preventDefault(); openSecondModal(); }} >
                  Sign Up
                </Link>
              </p>
            </div>          
        </Modal.Body>
      </Modal>

      <Modal className="common-modal login-modal" show={showSecondModal} onHide={() => setShowSecondModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Register</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSignup}>
            <Form.Group className="mb-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </Form.Group>
            <div className="w-100 text-center mb-3">
              <Button className="w-100" variant="primary" type="submit" disabled={signupLoading}>
                Sign Up
              </Button>
            </div>
            </Form>
            <div className="w-100 text-center mb-3">
              <p>Already have an account ? 
                <Link to="" onClick={(e) => { e.preventDefault(); backToFirstModal(); }} >
                  Sign In
                </Link>
              </p>
            </div>         
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Login;
