import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchUserData, updateUserData } from '../services/authService';
import './Profile.css';



const Profile = () => {
  const { user } = useAuth();

  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phoneNo: '',
    role: '',
    addressType: 'home',
    address: '',
    state: '',
    district: '',
    password: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchUserProfile = async () => {
      console.log('User in Profile:', user);
      if (user?.userId) {
        console.log('Fetching user data for userId:', user.userId);
        try {
          const result = await fetchUserData(user.userId);
          console.log('Fetch result:', result);
          if (result.success) {
            const data = result.data;
            setProfile({
              fullName: data.fullName || '',
              email: data.email || '',
              phoneNo: data.phoneNo || '',
              role: data.role || '',
              addressType: data.addressType || 'home',
              address: data.address || '',
              state: data.state || '',
              district: data.district || '',
              password: '' // Don't prefill password
            });
          } else {
            setMessage('Failed to load profile data: ' + result.error);
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
          setMessage('Error loading profile data');
        }
      } else {
        console.log('No userId available');
        setMessage('Please login to view profile');
      }
      setLoading(false);
    };

    fetchUserProfile();
  }, [user]);



  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    setMessage('');
  };

  const toggleEdit = () => {
    setIsEditing((prev) => !prev);
    setMessage('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const updateData = {
        fullName: profile.fullName,
        email: profile.email,
        password: profile.password,
        phoneNo: profile.phoneNo,
        role: profile.role,
        addressType: profile.addressType,
        address: profile.address,
        state: profile.state,
        district: profile.district
      };

     

      const result = await updateUserData(user.userId, updateData);
      if (result.success) {
        setMessage('Profile updated successfully');
        setIsEditing(false);
      } else {
        setMessage(result.error || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage('Error updating profile');
    }

    setSaving(false);
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="profile-grid">
          <section className="profile-card">
            <div className="profile-card-header">
              <h2>Loading Profile...</h2>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-grid">
        <section className="profile-card">
          <div className="profile-card-header">
            <h2>Personal Information</h2>
            <p>Update your details</p>
          </div>
          <form onSubmit={handleSave} className="profile-form">
            <div className="profile-section">
              <div className="section-header">
                <h3>Profile Details</h3>
                <button
                  type="button"
                  className="edit-btns"
                  onClick={toggleEdit}
                >
                  {isEditing ? 'Done' : 'Edit Profile'}
                </button>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={profile.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-field">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phoneNo"
                    value={profile.phoneNo}
                    onChange={handleChange}
                    placeholder="e.g. 1234567890"
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-field">
                  <label>Role</label>
                  <input
                    type="text"
                    name="role"
                    value={profile.role}
                    onChange={handleChange}
                    placeholder="USER or ADMIN"
                    disabled={!isEditing}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    value={profile.password}
                    onChange={handleChange}
                    placeholder="Leave empty to keep current password"
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>

            <div className="profile-section">
              <div className="section-header">
                <h3>Address</h3>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label>Address Type</label>
                  <select
                    name="addressType"
                    value={profile.addressType}
                    onChange={handleChange}
                    disabled={!isEditing}
                  >
                    <option value="home">Home</option>
                    <option value="office">Office</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={profile.address}
                    onChange={handleChange}
                    placeholder="Full address"
                    disabled={!isEditing}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    value={profile.state}
                    onChange={handleChange}
                    placeholder="State"
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-field">
                  <label>District</label>
                  <input
                    type="text"
                    name="district"
                    value={profile.district}
                    onChange={handleChange}
                    placeholder="District"
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>

            {message && <div className="profile-message">{message}</div>}
            <div className="actions">
              <button
                type="submit"
                className="save-btn"
                disabled={saving || !isEditing}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Profile;
