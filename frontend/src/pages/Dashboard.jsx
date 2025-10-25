import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { postsAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchUserPosts()
  }, [])

  const fetchUserPosts = async () => {
    try {
      setLoading(true)
      const response = await postsAPI.getUserPosts()
      setPosts(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch your posts')
      console.error('Error fetching user posts:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return
    }

    try {
      await postsAPI.deletePost(postId)
      setPosts(posts.filter(post => post._id !== postId))
    } catch (err) {
      console.error('Error deleting post:', err)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return <div className="loading">Loading your posts...</div>
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, {user?.username}! Manage your posts here.</p>
        </div>
        <Link to="/create-post" className="btn">
          Write New Post
        </Link>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{posts.length}</h3>
          <p>Total Posts</p>
        </div>
        <div className="stat-card">
          <h3>{posts.filter(post => post.status === 'published').length}</h3>
          <p>Published</p>
        </div>
        <div className="stat-card">
          <h3>{posts.filter(post => post.status === 'draft').length}</h3>
          <p>Drafts</p>
        </div>
        <div className="stat-card">
          <h3>{posts.reduce((total, post) => total + (post.views || 0), 0)}</h3>
          <p>Total Views</p>
        </div>
      </div>

      <div className="posts-section">
        <h2>Your Posts</h2>
        
        {posts.length === 0 ? (
          <div className="card">
            <p>You haven't written any posts yet.</p>
            <Link to="/create-post" className="btn">
              Write Your First Post
            </Link>
          </div>
        ) : (
          <div className="posts-list">
            {posts.map(post => (
              <div key={post._id} className="post-item">
                <div className="post-item-content">
                  <div className="post-item-header">
                    <h3>
                      <Link to={`/post/${post._id}`}>{post.title}</Link>
                    </h3>
                    <div className="post-item-meta">
                      <span className={`status status-${post.status}`}>
                        {post.status}
                      </span>
                      <span>{formatDate(post.createdAt)}</span>
                    </div>
                  </div>
                  
                  <p className="post-item-excerpt">
                    {post.excerpt || post.content.substring(0, 100) + '...'}
                  </p>
                  
                  <div className="post-item-stats">
                    <span>{post.views || 0} views</span>
                    <span>{post.comments?.length || 0} comments</span>
                    <span>{post.likes?.length || 0} likes</span>
                  </div>
                </div>
                
                <div className="post-item-actions">
                  <Link to={`/edit-post/${post._id}`} className="btn btn-secondary">
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDeletePost(post._id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
