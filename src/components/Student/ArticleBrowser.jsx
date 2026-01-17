import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArticleContext } from '../../context/ArticleContext.jsx'
// import { ArticleCard } from '../../Teacher/ArticleCard.jsx'
import Loading from '../Common/Loading.jsx'
import ErrorMessage from '../Common/ErrorMessage.jsx'
import { CATEGORIES } from '../../utils/constants.jsx'
import '../../styles/Components.css'

const ArticleBrowser = () => {
  const navigate = useNavigate()
  const { articles, loading, error, fetchArticles } = useContext(ArticleContext)
  
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredArticles, setFilteredArticles] = useState([])

  useEffect(() => {
    loadArticles()
  }, [])

  useEffect(() => {
    filterArticles()
  }, [articles, selectedCategory, searchQuery])

  const loadArticles = async () => {
    try {
      await fetchArticles()
    } catch (err) {
      console.error('Failed to load articles:', err)
    }
  }

  const filterArticles = () => {
    let filtered = [...articles]

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(article => article.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.tags?.some(tag => tag.toLowerCase().includes(query))
      )
    }

    setFilteredArticles(filtered)
  }

  const handleArticleClick = (articleId) => {
    navigate(`/student/article/${articleId}`)
  }

  if (loading) return <Loading message="Loading articles..." />

  return (
    <div className="article-browser">
      <div className="browser-header">
        <h1>Browse Articles</h1>
        <p>Explore our collection of educational content</p>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search articles by title, category, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      {/* Category Filters */}
      <div className="filters-section">
        <h3>Categories</h3>
        <div className="category-filters">
          <button
            className={`filter-btn ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            All ({articles.length})
          </button>
          {CATEGORIES.map(category => {
            const count = articles.filter(a => a.category === category).length
            return (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category} ({count})
              </button>
            )
          })}
        </div>
      </div>

      {/* Error Message */}
      {error && <ErrorMessage message={error} />}

      {/* Results Info */}
      <div className="results-info">
        <p>
          Showing <strong>{filteredArticles.length}</strong> article{filteredArticles.length !== 1 ? 's' : ''}
          {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          {searchQuery && ` matching "${searchQuery}"`}
        </p>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="articles-grid">
          {filteredArticles.map(article => (
            <ArticleCard
              key={article._id}
              article={article}
              onClick={() => handleArticleClick(article._id)}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <div className="no-results-icon">📚</div>
          <h3>No articles found</h3>
          <p>
            {searchQuery
              ? `No articles match "${searchQuery}"`
              : `No articles in ${selectedCategory}`}
          </p>
          {(searchQuery || selectedCategory !== 'All') && (
            <button
              className="btn btn-primary"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('All')
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default ArticleBrowser