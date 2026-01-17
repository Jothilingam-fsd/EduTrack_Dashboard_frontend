import React from 'react'
import { formatDate, timeAgo } from '../../utils/formatDate.js'
import '../../styles/Components.css'

const ArticleCard = ({ article, onClick }) => {
  const {
    title,
    category,
    thumbnail,
    createdBy,
    createdAt,
    viewCount,
    tags,
    estimatedReadTime
  } = article

  return (
    <div className="article-card" onClick={onClick}>
      {/* Thumbnail */}
      <div className="article-card-image">
        <img
          src={thumbnail || 'https://via.placeholder.com/400x250?text=Article'}
          alt={title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x250?text=Article'
          }}
        />
        <div className="article-overlay">
          <span className="read-more">Read Article →</span>
        </div>
      </div>

      {/* Content */}
      <div className="article-card-content">
        {/* Category Badge */}
        <span className="category-badge">{category}</span>

        {/* Title */}
        <h3 className="article-card-title">{title}</h3>

        {/* Meta Info */}
        <div className="article-card-meta">
          <div className="meta-item">
            <span className="meta-icon">👤</span>
            <span>{createdBy?.name || 'Unknown'}</span>
          </div>
          <div className="meta-item">
            <span className="meta-icon">📅</span>
            <span>{timeAgo(createdAt)}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="article-card-stats">
          <div className="stat-item">
            <span className="stat-icon">👁️</span>
            <span>{viewCount || 0} views</span>
          </div>
          {estimatedReadTime && (
            <div className="stat-item">
              <span className="stat-icon">⏱️</span>
              <span>{estimatedReadTime} min read</span>
            </div>
          )}
        </div>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="article-card-tags">
            {tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="tag">
                #{tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="tag">+{tags.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ArticleCard