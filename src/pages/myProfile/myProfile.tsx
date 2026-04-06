import { useEffect, useRef, useState } from "react";
import { Col, Row, Form, Button } from "react-bootstrap";
import { BsPencil, BsTrash, BsPlus } from "react-icons/bs";
import { isLoggedIn } from "../../utils/auth";
import {
  getProfile,
  uploadProfileImage,
  updateProfile
} from "../../api/profileService";

/* ================= TYPES ================= */

interface Address {
  id?: number;
  label: string;
  addressLine: string;
  isPrimary: boolean;
}

interface Profile {
  customerName: string;
  mobileNumber: string;
  customerEmail: string;
  profileImage?: string;
  addresses: Address[]; // ✅ MATCHES API
}

interface ProfileViewProps {
  onProfileUpdate?: (profile: Profile) => void;
}

/* ================= COMPONENT ================= */

const ProfileView: React.FC<ProfileViewProps> = ({ onProfileUpdate }) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editProfile, setEditProfile] = useState<Profile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);

  /* ================= AUTH GUARD ================= */
  useEffect(() => {
    if (!isLoggedIn()) {
      window.dispatchEvent(new Event("openLoginModal"));
    }
  }, []);

  if (!isLoggedIn()) {
    return (
      <div className="py-5 text-center">
        <h4>Please login to view your profile</h4>
      </div>
    );
  }
  
  /* ================= LOAD PROFILE ================= */
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const res = await getProfile();        
        setProfile({
          ...res.data,
          addresses: res.data.addresses ?? []
        });
      } catch (err: any) {
        console.error("Failed to load profile:", err);

        // Token expired / unauthorized        
        if (err?.response?.status === 401 || err?.response?.status === 404) {
          window.dispatchEvent(new Event("openLoginModal"));
        }
      } finally {
        setLoading(false);
      }
    };

    if (isLoggedIn()) {
      loadProfile();
    }
    const onUserLoggedIn = () => {
      loadProfile(); // 🔥 reload AFTER login
    };

    window.addEventListener("userLoggedIn", onUserLoggedIn);

    return () => {
      window.removeEventListener("userLoggedIn", onUserLoggedIn);
    };
  }, []);

  if (loading) return <p>Loading profile...</p>;
  if (!profile) return <p>No profile data found.</p>;

  const view = isEditing ? editProfile! : profile;

  /* ========== IMAGE UPLOAD ========== */
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;

    try {
      await uploadProfileImage(e.target.files[0]);
      const res = await getProfile();

      const updatedProfile = {
        ...res.data,
        addresses: res.data.addresses ?? []
      };

      setProfile(updatedProfile);
      if (isEditing) setEditProfile(updatedProfile);
    } catch (err) {
      console.error("Image upload failed:", err);
    }
  };

  /* ========== ADDRESS HANDLERS ========== */
  const addAddress = () => {
    if (!editProfile) return;

    setEditProfile({
      ...editProfile,
      addresses: [
        ...editProfile.addresses,
        {
          label: "Home",
          addressLine: "",
          isPrimary: editProfile.addresses.length === 0
        }
      ]
    });
  };

  const updateAddress = (
    index: number,
    field: keyof Address,
    value: string | boolean
  ) => {
    if (!editProfile) return;

    const updated = [...editProfile.addresses];
    updated[index] = { ...updated[index], [field]: value };

    setEditProfile({ ...editProfile, addresses: updated });
  };

  const setPrimaryAddress = (index: number) => {
    if (!editProfile) return;

    setEditProfile({
      ...editProfile,
      addresses: editProfile.addresses.map((addr, i) => ({
        ...addr,
        isPrimary: i === index
      }))
    });
  };

  const removeAddress = (index: number) => {
    if (!editProfile) return;

    const updated = editProfile.addresses.filter((_, i) => i !== index);

    if (!updated.some(a => a.isPrimary) && updated.length > 0) {
      updated[0].isPrimary = true;
    }

    setEditProfile({ ...editProfile, addresses: updated });
  };

  /* ========== SAVE PROFILE ========== */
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

  /* ================= UI ================= */

  return (
    <div className="my-profile">
      <Row className="gy-4">
        {/* Header */}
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
                  value={view.customerName}
                  onChange={e =>
                    setEditProfile({
                      ...editProfile!,
                      customerName: e.target.value
                    })
                  }
                />
              ) : (
                <h5 className="mb-0">{view.customerName}</h5>
              )}
            </div>

            {!isEditing ? (
              <Button
                size="sm"
                variant="dark"
                onClick={() => {
                  setEditProfile({
                    ...profile,
                    addresses: [...profile.addresses]
                  });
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

          {isEditing && (
            <div className="mt-2">
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
              <Button
                size="sm"
                variant="dark"
                onClick={() => fileInputRef.current?.click()}
              >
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
              value={view.mobileNumber}
              onChange={e =>
                setEditProfile({ ...editProfile!, mobileNumber: e.target.value })
              }
            />
          ) : (
            <p>{view.mobileNumber}</p>
          )}
        </Col>

        {/* Email */}
        <Col md={4}>
          <h6>Email Address</h6>
          <p>{view.customerEmail}</p>
        </Col>

        {/* Addresses */}
        <Col md={12}>
          <h6>Delivery Addresses</h6>

          {(view.addresses ?? []).map((addr, index) => (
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

                {addr.isPrimary && (
                  <span className="badge bg-success">Primary</span>
                )}
              </strong>

              {isEditing ? (
                <Form.Control
                  as="textarea"
                  rows={2}
                  className="mt-2"
                  value={addr.addressLine}
                  onChange={e =>
                    updateAddress(index, "addressLine", e.target.value)
                  }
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

        {/* Save */}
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
