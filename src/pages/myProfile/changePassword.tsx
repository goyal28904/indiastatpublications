import { useState } from "react";
import { Form, Button, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { changePassword } from "../../api/profileService";

const ChangePassword = () => {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (form.newPassword !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await changePassword(form);

      toast.success("Password updated successfully. Please login again.");

      // Clear form
      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      // Auto logout + open login modal
      setTimeout(() => {
        localStorage.clear(); // or remove only auth token
        window.dispatchEvent(new Event("openLoginModal"));
      }, 1500);

    } catch (err: any) {
      toast.error(err.response?.data || "Password update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form autoComplete="off">
      {/* Chrome autofill workaround */}
      <input
        type="text"
        name="username"
        autoComplete="username"
        style={{ display: "none" }}
      />

      <Form.Group className="mb-3">
        <Form.Label>Current Password</Form.Label>
        <Form.Control
          type="password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={e =>
            setForm({ ...form, currentPassword: e.target.value })
          }
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>New Password</Form.Label>
        <Form.Control
          type="password"
          autoComplete="new-password"
          value={form.newPassword}
          onChange={e =>
            setForm({ ...form, newPassword: e.target.value })
          }
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Confirm Password</Form.Label>
        <Form.Control
          type="password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={e =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
        />
      </Form.Group>

      <Button
        variant="dark"
        onClick={handleSubmit}
        disabled={loading}
        className="px-4"
      >
        {loading ? (
          <>
            <Spinner
              as="span"
              animation="border"
              size="sm"
              className="me-2"
            />
            Updating...
          </>
        ) : (
          "Update Password"
        )}
      </Button>
    </Form>
  );
};

export default ChangePassword;
