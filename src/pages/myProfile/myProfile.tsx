import { useEffect, useRef, useState } from "react";
import { Col, Row, Form, Button } from "react-bootstrap";
import { BsPencil, BsTrash, BsPlus } from "react-icons/bs";
import { getProfile, uploadProfileImage, updateProfile } from "../../api/profileService";

interface Address {
  id?: number;
  label: string;
  addressLine: string;
  isPrimary: boolean;
}

interface Profile {
  fullName: string;
  mobile: string;
  email: string;
  profileImage?: string;
  addresses: Address[];
}

interface ProfileViewProps {
  onProfileUpdate?: (profile: Profile) => void; // optional callback to parent
}

const ProfileView: React.FC<ProfileViewProps> = ({ onProfileUpdate }) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editProfile, setEditProfile] = useState<Profile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load profile from API
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const res = await getProfile();
        setProfile({ ...res.data, addresses: res.data.addresses ?? [] });
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  if (loading) return <p>Loading profile...</p>;
  if (!profile) return <p>No profile data found.</p>;

  const view = isEditing ? editProfile! : profile;

  // Image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    try {
      await uploadProfileImage(e.target.files[0]);
      const res = await getProfile();
      setProfile({ ...res.data, addresses: res.data.addresses ?? [] });
      if (isEditing) setEditProfile({ ...res.data, addresses: res.data.addresses ?? [] });
    } catch (err) {
      console.error("Image upload failed:", err);
    }
  };

  // Address handlers
  const addAddress = () => {
    if (!editProfile) return;
    setEditProfile({
      ...editProfile,
      addresses: [
        ...editProfile.addresses,
        { label: "Home", addressLine: "", isPrimary: editProfile.addresses.length === 0 }
      ]
    });
  };

  const updateAddress = (index: number, field: keyof Address, value: string | boolean) => {
    if (!editProfile) return;
    const updated = [...editProfile.addresses];
    updated[index] = { ...updated[index], [field]: value };
    setEditProfile({ ...editProfile, addresses: updated });
  };

  const setPrimaryAddress = (index: number) => {
    if (!editProfile) return;
    setEditProfile({
      ...editProfile,
      addresses: editProfile.addresses.map((addr, i) => ({ ...addr, isPrimary: i === index }))
    });
  };

  const removeAddress = (index: number) => {
    if (!editProfile) return;
    const updated = editProfile.addresses.filter((_, i) => i !== index);
    if (!updated.some(a => a.isPrimary) && updated.length > 0) updated[0].isPrimary = true;
    setEditProfile({ ...editProfile, addresses: updated });
  };

  // Save profile
  const handleSave = async () => {
    if (!editProfile) return;
    try {
      await updateProfile(editProfile);
      setProfile(editProfile);
      onProfileUpdate?.(editProfile);
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  return (
    <div className="my-profile">
      <Row className="gy-4">
        {/* Header: Image + Name + Edit/Cancel button */}
        <Col md={12}>
          <div className="d-flex align-items-center justify-content-between border-bottom pb-4">
            <div className="d-flex align-items-center gap-3">
              <img
                src={view.profileImage || "/images/avatar.jpg"}
                width={80}
                height={80}
                className="rounded-circle"
                alt="Profile"
              />
              {isEditing ? (
                <Form.Control
                  size="sm"
                  value={view.fullName}
                  onChange={e => setEditProfile({ ...editProfile!, fullName: e.target.value })}
                />
              ) : (
                <h5 className="mb-0">{view.fullName}</h5>
              )}
            </div>

            {/* Edit / Cancel button */}
            <div>
              {!isEditing ? (
                <Button
                  size="sm"
                  variant="dark"
                  onClick={() => {
                    if (profile) setEditProfile({ ...profile, addresses: [...profile.addresses] });
                    setIsEditing(true);
                  }}
                >
                  <BsPencil /> Edit Profile
                </Button>
              ) : (
                <Button size="sm" variant="secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              )}
            </div>
          </div>

          {/* Upload Image button (edit mode) */}
          {isEditing && (
            <div className="mt-2">
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
              <Button size="sm" variant="dark" onClick={() => fileInputRef.current?.click()}>
                Upload Image
              </Button>
            </div>
          )}
        </Col>

        {/* Mobile */}
        <Col md={4}>
          <h6>Mobile Number</h6>
          {isEditing ? (
            <Form.Control
              size="sm"
              value={view.mobile}
              onChange={e => setEditProfile({ ...editProfile!, mobile: e.target.value })}
            />
          ) : (
            <p>{view.mobile}</p>
          )}
        </Col>

        {/* Email */}
        <Col md={4}>
          <h6>Email Address</h6>
          {isEditing ? (
            <Form.Control
              size="sm"
              value={view.email}
              onChange={e => setEditProfile({ ...editProfile!, email: e.target.value })}
            />
          ) : (
            <p>{view.email}</p>
          )}
        </Col>

        {/* Addresses */}
        <Col md={12}>
          <h6>Delivery Addresses</h6>
          {view.addresses.map((addr, index) => (
            <div key={index} className="border rounded p-3 mb-3">
              <strong className="d-flex align-items-center gap-2">
                {isEditing ? (
                  <Form.Control
                    size="sm"
                    value={addr.label}
                    onChange={e => updateAddress(index, "label", e.target.value)}
                  />
                ) : (
                  addr.label
                )}
                {addr.isPrimary && <span className="badge bg-success">Primary</span>}
              </strong>

              {isEditing ? (
                <Form.Control
                  as="textarea"
                  rows={2}
                  className="mt-2"
                  value={addr.addressLine}
                  onChange={e => updateAddress(index, "addressLine", e.target.value)}
                />
              ) : (
                <p className="mb-0 mt-1">{addr.addressLine}</p>
              )}

              {isEditing && (
                <div className="d-flex justify-content-end gap-3 mt-2">
                  <Form.Check
                    type="radio"
                    label="Primary"
                    checked={addr.isPrimary}
                    onChange={() => setPrimaryAddress(index)}
                  />
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => removeAddress(index)}
                  >
                    <BsTrash />
                  </Button>
                </div>
              )}
            </div>
          ))}

          {isEditing && (
            <Button variant="outline-primary" onClick={addAddress}>
              <BsPlus /> Add Address
            </Button>
          )}
        </Col>

        {/* Save Button */}
        {isEditing && (
          <Col md={12}>
            <Button variant="dark" onClick={handleSave}>
              Update Profile
            </Button>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default ProfileView;