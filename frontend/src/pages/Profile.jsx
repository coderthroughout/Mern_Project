import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const Profile = () => {
  const { user, updateProfile } = useAuth()
  const [formData, setFormData] = useState({
    username: user?.username || '',
    bio: user?.bio || '',
    avatar: user?.avatar || ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const result = await updateProfile(formData)
      if (result.success) {
        setMessage('Profile updated successfully!')
      } else {
        setMessage(result.message)
      }
    } catch (err) {
      setMessage('Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="profile">
      <div className="form-container">
        <div className="card">
          <div className="card-header">
            <h1>Profile Settings</h1>
            <p>Update your profile information.</p>
          </div>

          {message && (
            <div className={message.includes('successfully') ? 'success' : 'error'}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="form-input"
                required
                minLength="3"
                maxLength="20"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                value={user?.email || ''}
                className="form-input"
                disabled
              />
              <small>Email cannot be changed</small>
            </div>

            <div className="form-group">
              <label htmlFor="bio" className="form-label">Bio</label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="form-input form-textarea"
                rows="4"
                maxLength="200"
                placeholder="Tell us about yourself..."
              />
              <small>{formData.bio.length}/200 characters</small>
            </div>

            <div className="form-group">
              <label htmlFor="avatar" className="form-label">Avatar URL</label>
              <input
                type="url"
                id="avatar"
                name="avatar"
                value={formData.avatar}
                onChange={handleChange}
                className="form-input"
                placeholder="https://example.com/avatar.jpg"
              />
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn"
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update Profile'}
              </button>
            </div>
          </form>

          <div className="profile-info">
            <h3>Account Information</h3>
            <div className="info-item">
              <strong>Role:</strong> {user?.role || 'user'}
            </div>
            <div className="info-item">
              <strong>Member since:</strong> {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
