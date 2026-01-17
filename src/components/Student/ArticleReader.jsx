import React, { useState, useEffect, useContext, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext.jsx'
import { getArticle } from '../../services/articleService.jsx'
import { trackView } from '../../services/analyticsService.jsx'
import HighlightPanel from './HighlightPanel.jsx'
import Loading from '../Common/Loading.jsx'
import ErrorMessage from '../Common/ErrorMessage.jsx'
import { formatDateTime } from '../../utils/formatDate.jsx'
import '../../styles/Components.css'

const ArticleReader = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { token } = useContext(AuthContext)
  
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedText, setSelectedText] = useState('')
  const [selectionRange, setSelectionRange] = useState(null)
  const [showHighlightPanel, setShowHighlightPanel] = useState(false)
  
  const startTime = useRef(Date.now())
  const contentRef = useRef(null)

  useEffect(() => {
    loadArticle()
    
    // Track view on mount
    trackArticleView(0)

    // Track reading time on unmount
    return () => {
      const duration = Math.floor((Date.now() - startTime.current) / 1000)
      trackArticleView(duration)
    }
  }, [id])

  const loadArticle = async () => {
    try {
      const response = await getArticle(id)
      setArticle(response.data)
    } catch (err) {
      setError(err.message || 'Failed to load article')
    } finally {
      setLoading(false)
    }
  }

  const trackArticleView = async (duration) => {
    try {
      await trackView(id, duration, token)
    } catch (err) {
      console.error('Failed to track view:', err)
    }
  }

  const handleTextSelection = () => {
    const selection = window.getSelection()
    const text = selection.toString().trim()

    if (text.length > 0 && text.length <= 1000) {
      setSelectedText(text)
      setSelectionRange({
        start: selection.anchorOffset,
        end: selection.focusOffset
      })
      setShowHighlightPanel(true)
    } else {
      setShowHighlightPanel(false)
    }
  }

  const handleHighlightCreated = () => {
    setShowHighlightPanel(false)
    setSelectedText('')
    window.getSelection().removeAllRanges()
  }

  if (loading) return <Loading message="Loading article..." />
  if (error) return <ErrorMessage message={error} />
  if (!article) return <div>Article not found</div>

  return (
    <div className="article-reader">
      <div className="reader-container">
        {/* Back Button */}
        <button className="back-button" onClick={() => navigate('/student/articles')}>
          ← Back to Articles
        </button>

        {/* Article Header */}
        <header className="article-header">
          <span className="category-badge large">{article.category}</span>
          <h1 className="article-title">{article.title}</h1>
          
          <div className="article-info">
            <div className="info-item">
              <span className="info-icon">👤</span>
              <span>By {article.createdBy?.name || 'Unknown Author'}</span>
            </div>
            <div className="info-item">
              <span className="info-icon">📅</span>
              <span>{formatDateTime(article.createdAt)}</span>
            </div>
            <div className="info-item">
              <span className="info-icon">👁️</span>
              <span>{article.viewCount || 0} views</span>
            </div>
            {article.estimatedReadTime && (
              <div className="info-item">
                <span className="info-icon">⏱️</span>
                <span>{article.estimatedReadTime} min read</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="article-tags">
              {article.tags.map((tag, index) => (
                <span key={index} className="tag">#{tag}</span>
              ))}
            </div>
          )}
        </header>

        {/* Article Content */}
        <article 
          className="article-content"
          ref={contentRef}
          onMouseUp={handleTextSelection}
        >
          {article.contentBlocks?.map((block, index) => (
            <div key={block._id || index} className="content-block">
              {block.type === 'text' && (
                <div className="text-block">
                  <p>{block.content}</p>
                </div>
              )}

              {block.type === 'image' && (
                <div className="image-block">
                  <img
                    src={block.url}
                    alt={block.content || 'Article image'}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x400?text=Image+Not+Available'
                    }}
                  />
                  {block.content && (
                    <p className="image-caption">{block.content}</p>
                  )}
                </div>
              )}

              {block.type === 'video' && (
                <div className="video-block">
                  <iframe
                    src={block.url}
                    title={block.content || 'Video'}
                    frameBorder="0"
                    allowFullScreen
                  />
                  {block.content && (
                    <p className="video-caption">{block.content}</p>
                  )}
                </div>
              )}

              {block.type === '3d' && (
                <div className="3d-block">
                  <div className="3d-placeholder">
                    <p>🎨 3D Object Viewer</p>
                    <a
                      href={block.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      View 3D Model
                    </a>
                  </div>
                  {block.content && (
                    <p className="3d-caption">{block.content}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </article>

        {/* Highlight Panel */}
        {showHighlightPanel && (
          <HighlightPanel
            articleId={id}
            selectedText={selectedText}
            position={selectionRange}
            onHighlightCreated={handleHighlightCreated}
            onCancel={() => setShowHighlightPanel(false)}
          />
        )}

        {/* Article Footer */}
        <footer className="article-footer">
          <div className="footer-actions">
            <button className="btn btn-secondary" onClick={() => navigate('/student/articles')}>
              ← Back to Articles
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/student/highlights')}>
              View My Highlights →
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default ArticleReader