import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext.jsx'
import { ArticleContext } from '../../context/ArticleContext.jsx'
import Loading from '../Common/Loading.jsx'
import ErrorMessage from '../Common/ErrorMessage.jsx'
import Modal from '../Common/Modal.jsx'
import { formatDate } from '../../utils/formatDate.jsx'
import '../../styles/Components.css'

const ArticleList = () => {
  const navigate = useNavigate()
  const { user, token } = useContext(AuthContext)
  const { articles, loading, error, fetchArticles, deleteArticle } = useContext(ArticleContext)
  
  const [myArticles, setMyArticles] = useState([])
  const [deleteModal, setDeleteModal] = useState({ show: false, article: null })
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    loadMyArticles()
  }, [])

  useEffect(() => {
    // Filter articles by current teacher
    const filtered = articles.filter(article => article.createdBy?._id === user?.id)
    setMyArticles(filtered)
  }, [articles, user])

  const loadMyArticles = async () => {
    try {
      await fetchArticles({ teacherId: user?.id })
    } catch (err) {
      console.error('Failed to load articles:', err)
    }
  }

  const handleEdit = (articleId) => {
    navigate(`/teacher/edit/${articleId}`)
  }

  const handleDeleteClick = (article) => {
    setDeleteModal({ show: true, article })
  }

  const handleDeleteConfirm = async () => {
    if (!deleteModal.article) return

    setDeleting(true)
    try {
      await deleteArticle(deleteModal.article._id)
      setDeleteModal({ show: false, article: null })
    } catch (err) {
      console.error('Failed to delete article:', err)
    } finally {
      setDeleting(false)
    }
  }

  if (loading) return <Loading message="Loading your articles..." />

  return (
    <div className="article-list-container">
      <div className="list-header">
        <div>
          <h1>My Articles</h1>
          <p>Manage your educational content</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/teacher/create')}
        >
          + Create New Article
        </button>
      </div>

      {error && <ErrorMessage message={error} />}

      {myArticles.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No articles yet</h3>
          <p>Create your first article to get started</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/teacher/create')}
          >
            Create Article
          </button>
        </div>
      ) : (
        <div className="articles-table">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Views</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {myArticles.map((article) => (
                <tr key={article._id}>
                  <td>
                    <div className="article-title-cell">
                      {article.thumbnail && (
                        <img
                          src={article.thumbnail}
                          alt=""
                          className="article-thumb"
                        />
                      )}
                      <span>{article.title}</span>
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">{article.category}</span>
                  </td>
                  <td>{article.viewCount || 0}</td>
                  <td>
                    <span className={`status-badge ${article.status}`}>
                      {article.status}
                    </span>
                  </td>
                  <td>{formatDate(article.createdAt)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon"
                        onClick={() => navigate(`/teacher/article/${article._id}`)}
                        title="View"
                      >
                        👁️
                      </button>
                      <button
                        className="btn-icon"
                        onClick={() => handleEdit(article._id)}
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        className="btn-icon danger"
                        onClick={() => handleDeleteClick(article)}
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.show}
        onClose={() => setDeleteModal({ show: false, article: null })}
        title="Delete Article"
        size="medium"
      >
        <div className="delete-modal-content">
          <p>Are you sure you want to delete this article?</p>
          <h4>"{deleteModal.article?.title}"</h4>
          <p className="warning-text">⚠️ This action cannot be undone.</p>
          
          <div className="modal-actions">
            <button
              className="btn btn-secondary"
              onClick={() => setDeleteModal({ show: false, article: null })}
              disabled={deleting}
            >
              Cancel
            </button>
            <button
              className="btn btn-danger"
              onClick={handleDeleteConfirm}
              disabled={deleting}
            >
              {deleting ? 'Deleting...' : 'Delete Article'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default ArticleList