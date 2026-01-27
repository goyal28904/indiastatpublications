import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { changePassword } from "../../api/profileService";

const ChangePassword = () => {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleSubmit = async () => {
    try {
      await changePassword(form);
      alert("Password updated successfully");
    } catch (err: any) {
      alert(err.response?.data || "Password update failed");
    }
  };

  return (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Current Password</Form.Label>
        <Form.Control
          type="password"
          onChange={e =>
            setForm({ ...form, currentPassword: e.target.value })
          }
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>New Password</Form.Label>
        <Form.Control
          type="password"
          onChange={e =>
            setForm({ ...form, newPassword: e.target.value })
          }
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Confirm Password</Form.Label>
        <Form.Control
          type="password"
          onChange={e =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
        />
      </Form.Group>

      <Button onClick={handleSubmit}>Update Password</Button>
    </>
  );
};

export default ChangePassword;
