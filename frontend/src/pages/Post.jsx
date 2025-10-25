import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { postsAPI, commentsAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

const Post = () => {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [newComment, setNewComment] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)

  useEffect(() => {
    fetchPost()
    fetchComments()
  }, [id])

  const fetchPost = async () => {
    try {
      const response = await postsAPI.getPost(id)
      setPost(response.data)
    } catch (err) {
      setError('Failed to fetch post')
      console.error('Error fetching post:', err)
    }
  }

  const fetchComments = async () => {
    try {
      const response = await commentsAPI.getComments(id)
      setComments(response.data)
    } catch (err) {
      console.error('Error fetching comments:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim() || !isAuthenticated) return

    try {
      setSubmittingComment(true)
      const response = await commentsAPI.addComment(id, { content: newComment })
      setComments([response.data.comment, ...comments])
      setNewComment('')
    } catch (err) {
      console.error('Error adding comment:', err)
    } finally {
      setSubmittingComment(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return <div className="loading">Loading post...</div>
  }

  if (error || !post) {
    return <div className="error">{error || 'Post not found'}</div>
  }

  return (
    <div className="post-page">
      <article className="post-detail">
        <header className="post-header">
          <h1>{post.title}</h1>
          
          <div className="post-meta">
            <div className="author-info">
              <span>By {post.author?.username}</span>
              {post.author?.bio && <span className="author-bio">{post.author.bio}</span>}
            </div>
            <div className="post-dates">
              <span>Published: {formatDate(post.createdAt)}</span>
              {post.updatedAt !== post.createdAt && (
                <span>Updated: {formatDate(post.updatedAt)}</span>
              )}
            </div>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          )}
        </header>

        {post.featuredImage && (
          <div className="post-image-container">
            <img 
              src={post.featuredImage} 
              alt={post.title}
              className="post-featured-image"
            />
          </div>
        )}

        <div className="post-content">
          <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br>') }} />
        </div>

        <div className="post-stats">
          <span>{post.views} views</span>
          <span>{comments.length} comments</span>
          <span>{post.likes?.length || 0} likes</span>
        </div>
      </article>

      {/* Comments Section */}
      <section className="comments-section">
        <h2>Comments ({comments.length})</h2>

        {/* Add Comment Form */}
        {isAuthenticated ? (
          <form onSubmit={handleSubmitComment} className="comment-form">
            <div className="form-group">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write your comment..."
                className="form-input form-textarea"
                rows="4"
                required
              />
            </div>
            <button 
              type="submit" 
              className="btn"
              disabled={submittingComment || !newComment.trim()}
            >
              {submittingComment ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <div className="login-prompt">
            <p>
              <Link to="/login">Login</Link> to post a comment
            </p>
          </div>
        )}

        {/* Comments List */}
        <div className="comments-list">
          {comments.length === 0 ? (
            <p>No comments yet. Be the first to comment!</p>
          ) : (
            comments.map(comment => (
              <div key={comment._id} className="comment">
                <div className="comment-header">
                  <span className="comment-author">{comment.author?.username}</span>
                  <span className="comment-date">{formatDate(comment.createdAt)}</span>
                </div>
                <div className="comment-content">{comment.content}</div>
                <div className="comment-actions">
                  <span>{comment.likes?.length || 0} likes</span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}

export default Post
