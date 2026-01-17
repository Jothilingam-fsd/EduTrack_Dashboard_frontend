import React, { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthContext.jsx'
import { createHighlight } from '../../services/highlightService.jsx'
import { HIGHLIGHT_COLORS } from '../../utils/constants.jsx'
import '../../styles/Components.css'

const HighlightPanel = ({ articleId, selectedText, position, onHighlightCreated, onCancel }) => {
  const { token } = useContext(AuthContext)
  
  const [note, setNote] = useState('')
  const [color, setColor] = useState('#ffeb3b')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSave = async () => {
    if (!selectedText.trim()) {
      setError('No text selected')
      return
    }

    setSaving(true)
    setError('')

    try {
      const highlightData = {
        articleId,
        text: selectedText,
        note: note.trim(),
        color,
        position
      }

      await createHighlight(highlightData, token)
      onHighlightCreated()
    } catch (err) {
      setError(err.message || 'Failed to save highlight')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="highlight-panel">
      <div className="panel-header">
        <h4>💡 Create Highlight</h4>
        <button className="close-btn" onClick={onCancel}>×</button>
      </div>

      {/* Selected Text Preview */}
      <div className="selected-text-preview">
        <p className="preview-label">Selected Text:</p>
        <div className="preview-text" style={{ backgroundColor: color }}>
          "{selectedText.length > 150 ? selectedText.substring(0, 150) + '...' : selectedText}"
        </div>
      </div>

      {/* Color Picker */}
      <div className="color-picker">
        <p className="picker-label">Highlight Color:</p>
        <div className="color-options">
          {HIGHLIGHT_COLORS.map((colorOption) => (
            <button
              key={colorOption.value}
              className={`color-btn ${color === colorOption.value ? 'active' : ''}`}
              style={{ backgroundColor: colorOption.value }}
              onClick={() => setColor(colorOption.value)}
              title={colorOption.label}
            >
              {color === colorOption.value && '✓'}
            </button>
          ))}
        </div>
      </div>

      {/* Note Input */}
      <div className="note-input">
        <label htmlFor="highlight-note">Add Note (optional):</label>
        <textarea
          id="highlight-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add your thoughts, questions, or comments..."
          rows="3"
          maxLength="500"
        />
        <span className="char-count">{note.length}/500</span>
      </div>

      {/* Error Message */}
      {error && (
        <div className="error-message small">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="panel-actions">
        <button
          className="btn btn-secondary btn-sm"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>
        <button
          className="btn btn-primary btn-sm"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Saving...' : '💾 Save Highlight'}
        </button>
      </div>

      {/* Instructions */}
      <div className="panel-hint">
        <small>💡 Tip: Select text and create highlights to remember important points!</small>
      </div>
    </div>
  )
}

export default HighlightPanel