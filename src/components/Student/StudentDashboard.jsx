import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { getStudentDashboard } from '../../services/analyticsService';
import StudentAnalytics from './StudentAnalytics';
import Loading from '../Common/Loading';
import ErrorMessage from '../Common/ErrorMessage';

const StudentDashboard = () => {
  const { token } = useContext(AuthContext);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getStudentDashboard(token);
      setDashboardData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!dashboardData) return null;

  const { summary, readingTimeByCategory, recentArticles } = dashboardData;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>My Learning Dashboard</h1>
        <p>Track your progress and achievements</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <h3>Articles Read</h3>
          <div className="stat-value">{summary.totalArticles}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <h3>Reading Time</h3>
          <div className="stat-value">{summary.totalReadingTime} min</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <h3>Completed</h3>
          <div className="stat-value">{summary.completedArticles}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <h3>Avg Completion</h3>
          <div className="stat-value">{summary.avgCompletion}%</div>
        </div>
      </div>

      <StudentAnalytics readingTimeByCategory={readingTimeByCategory} />

      <div className="table-container">
        <h3>Recently Read Articles</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Views</th>
              <th>Time Spent</th>
              <th>Completion</th>
              <th>Last Read</th>
            </tr>
          </thead>
          <tbody>
            {recentArticles.map((article) => (
              <tr key={article.id}>
                <td>{article.title}</td>
                <td><span className="category-badge">{article.category}</span></td>
                <td>{article.views}</td>
                <td>{article.duration} min</td>
                <td>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${article.completionPercentage}%` }}
                    />
                  </div>
                  <span>{article.completionPercentage}%</span>
                </td>
                <td>{new Date(article.lastViewedAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentDashboard;
