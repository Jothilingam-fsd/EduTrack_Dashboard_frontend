import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArticleContext } from '../../context/ArticleContext.jsx'
import ErrorMessage from '../Common/ErrorMessage.jsx'
import { CATEGORIES, CONTENT_TYPES } from '../../utils/constants.jsx'
import { validateArticle } from '../../utils/validators.jsx'
import '../../styles/Components.css'

const ArticleForm = ({ initialData, mode = 'create' }) => {
  const navigate = useNavigate()
  const { createArticle, updateArticle } = useContext(ArticleContext)
  
  const [formData, setFormData] = useState(initialData || {
    title: '',
    category: 'Science',
    contentBlocks: [{ type: 'text', content: '', url: '', order: 0 }],
    thumbnail: '',
    tags: '',
    status: 'published'
  })
  
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const handleBlockChange = (index, field, value) => {
    const newBlocks = [...formData.contentBlocks]
    newBlocks[index] = { ...newBlocks[index], [field]: value }
    setFormData({ ...formData, contentBlocks: newBlocks })
  }

  const addContentBlock = () => {
    setFormData({
      ...formData,
      contentBlocks: [
        ...formData.contentBlocks,
        { type: 'text', content: '', url: '', order: formData.contentBlocks.length }
      ]
    })
  }

  const removeContentBlock = (index) => {
    if (formData.contentBlocks.length === 1) {
      setErrors({ ...errors, contentBlocks: 'At least one content block is required' })
      return
    }
    const newBlocks = formData.contentBlocks.filter((_, i) => i !== index)
    setFormData({ ...formData, contentBlocks: newBlocks })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate
    const validation = validateArticle(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setLoading(true)
    setErrors({})

    try {
      const submitData = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean)
      }

      if (mode === 'create') {
        await createArticle(submitData)
        navigate('/teacher/articles')
      } else {
        await updateArticle(initialData._id, submitData)
        navigate('/teacher/articles')
      }
    } catch (err) {
      setErrors({ submit: err.message || 'Failed to save article' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="article-form-container">
      <div className="form-header">
        <h1>{mode === 'create' ? 'Create New Article' : 'Edit Article'}</h1>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/teacher/articles')}
        >
          Cancel
        </button>
      </div>

      {errors.submit && <ErrorMessage message={errors.submit} />}

      <form onSubmit={handleSubmit} className="article-form">
        {/* Title */}
        <div className="form-group">
          <label>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter article title"
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>

        {/* Category and Status */}
        <div className="form-row">
          <div className="form-group">
            <label>Category *</label>
            <select name="category" value={formData.category} onChange={handleChange}>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Thumbnail */}
        <div className="form-group">
          <label>Thumbnail URL</label>
          <input
            type="url"
            name="thumbnail"
            value={formData.thumbnail}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
          {formData.thumbnail && (
            <div className="thumbnail-preview">
              <img src={formData.thumbnail} alt="Preview" />
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="form-group">
          <label>Tags (comma-separated)</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="science, biology, photosynthesis"
          />
          <small>Separate tags with commas</small>
        </div>

        {/* Content Blocks */}
        <div className="content-blocks-section">
          <div className="section-header">
            <h3>Content Blocks *</h3>
            <button type="button" onClick={addContentBlock} className="btn btn-secondary btn-sm">
              + Add Block
            </button>
          </div>

          {errors.contentBlocks && (
            <span className="error-text">{errors.contentBlocks}</span>
          )}

          {formData.contentBlocks.map((block, index) => (
            <div key={index} className="content-block-editor">
              <div className="block-header">
                <span className="block-number">Block {index + 1}</span>
                <div className="block-controls">
                  <select
                    value={block.type}
                    onChange={(e) => handleBlockChange(index, 'type', e.target.value)}
                    className="block-type-select"
                  >
                    {CONTENT_TYPES.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                  
                  {formData.contentBlocks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeContentBlock(index)}
                      className="btn btn-danger btn-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {block.type === 'text' ? (
                <textarea
                  value={block.content}
                  onChange={(e) => handleBlockChange(index, 'content', e.target.value)}
                  placeholder="Enter text content..."
                  rows="5"
                  required
                />
              ) : (
                <>
                  <input
                    type="url"
                    value={block.url || ''}
                    onChange={(e) => handleBlockChange(index, 'url', e.target.value)}
                    placeholder={`Enter ${block.type} URL`}
                    required
                  />
                  <input
                    type="text"
                    value={block.content}
                    onChange={(e) => handleBlockChange(index, 'content', e.target.value)}
                    placeholder="Description (optional)"
                  />
                </>
              )}
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/teacher/articles')}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : (mode === 'create' ? 'Create Article' : 'Update Article')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ArticleForm