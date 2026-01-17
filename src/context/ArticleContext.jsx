import React, { createContext, useState, useContext } from 'react';
import { AuthContext } from './AuthContext';
import * as articleService from '../services/articleService';

export const ArticleContext = createContext();

export const ArticleProvider = ({ children }) => {
  const { token } = useContext(AuthContext);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchArticles = async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await articleService.getArticles(filters);
      setArticles(data.data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createArticle = async (articleData) => {
    setLoading(true);
    setError(null);
    try {
      const newArticle = await articleService.createArticle(articleData, token);
      setArticles(prev => [newArticle.data, ...prev]);
      return newArticle;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateArticle = async (id, articleData) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await articleService.updateArticle(id, articleData, token);
      setArticles(prev => 
        prev.map(article => article._id === id ? updated.data : article)
      );
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteArticle = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await articleService.deleteArticle(id, token);
      setArticles(prev => prev.filter(article => article._id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    articles,
    loading,
    error,
    fetchArticles,
    createArticle,
    updateArticle,
    deleteArticle
  };

  return (
    <ArticleContext.Provider value={value}>
      {children}
    </ArticleContext.Provider>
  );
};