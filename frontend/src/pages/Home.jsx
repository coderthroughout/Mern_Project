import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { postsAPI } from '../services/api'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({})
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    fetchPosts()
  }, [currentPage])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const response = await postsAPI.getPosts(currentPage, 6)
      setPosts(response.data.posts)
      setPagination(response.data.pagination)
      setError(null)
    } catch (err) {
      setError('Failed to fetch posts')
      console.error('Error fetching posts:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content
    return content.substring(0, maxLength) + '...'
  }

  if (loading) {
    return <div className="loading">Loading posts...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome to Our Blog Platform</h1>
        <p>Discover amazing stories, insights, and ideas from our community of writers.</p>
      </div>

      <div className="posts-section">
        <h2>Latest Posts</h2>
        
        {posts.length === 0 ? (
          <div className="card">
            <p>No posts available yet. Be the first to share your story!</p>
          </div>
        ) : (
          <div className="posts-grid">
            {posts.map(post => (
              <article key={post._id} className="post-card">
                {post.featuredImage && (
                  <img 
                    src={post.featuredImage} 
                    alt={post.title}
                    className="post-image"
                  />
                )}
                <div className="post-content">
                  <div className="post-meta">
                    <span>By {post.author?.username}</span>
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                  
                  <h3>
                    <Link to={`/post/${post._id}`} className="post-title-link">
                      {post.title}
                    </Link>
                  </h3>
                  
                  <p>{truncateContent(post.excerpt || post.content)}</p>
                  
                  {post.tags && post.tags.length > 0 && (
                    <div className="post-tags">
                      {post.tags.map((tag, index) => (
                        <span key={index} className="tag">{tag}</span>
                      ))}
                    </div>
                  )}
                  
                  <div className="post-stats">
                    <span>{post.views} views</span>
                    <span>{post.comments?.length || 0} comments</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="pagination">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="btn btn-secondary"
            >
              Previous
            </button>
            
            <span className="pagination-info">
              Page {pagination.current} of {pagination.pages}
            </span>
            
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, pagination.pages))}
              disabled={currentPage === pagination.pages}
              className="btn btn-secondary"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
