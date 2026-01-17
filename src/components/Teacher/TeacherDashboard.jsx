import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { getTeacherDashboard } from '../../services/analyticsService';
import TeacherAnalytics from './TeacherAnalytics';
import Loading from '../Common/Loading';
import ErrorMessage from '../Common/ErrorMessage';
import '../../styles/Dashboard.css';

const TeacherDashboard = () => {
  const { token } = useContext(AuthContext);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getTeacherDashboard(token);
      setDashboardData(response.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading message="Loading dashboard..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!dashboardData) return null;

  const { summary, articlesWithViews, categoryViews, dailyEngagement, studentProgress } = dashboardData;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Teacher Dashboard</h1>
        <p>Track student engagement and article performance</p>
      </div>

      {/* Summary Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <h3>Total Articles</h3>
          <div className="stat-value">{summary.totalArticles}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <h3>Total Students</h3>
          <div className="stat-value">{summary.totalStudents}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">👁️</div>
          <h3>Total Views</h3>
          <div className="stat-value">{summary.totalViews}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <h3>Top Category</h3>
          <div className="stat-value">
            {summary.topCategories[0]?.category || 'N/A'}
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <TeacherAnalytics 
        articlesWithViews={articlesWithViews}
        categoryViews={categoryViews}
        dailyEngagement={dailyEngagement}
      />

      {/* Article Performance Table */}
      <div className="table-container">
        <h3>Article Performance</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Views</th>
              <th>Unique Readers</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {articlesWithViews.map((article) => (
              <tr key={article.id}>
                <td>{article.title}</td>
                <td>
                  <span className="category-badge">{article.category}</span>
                </td>
                <td>{article.views}</td>
                <td>{article.uniqueReaders}</td>
                <td>{new Date(article.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Student Progress */}
      <div className="table-container">
        <h3>Student Progress</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Articles Read</th>
              <th>Total Views</th>
              <th>Reading Time (min)</th>
              <th>Avg Completion</th>
            </tr>
          </thead>
          <tbody>
            {studentProgress.map((student) => (
              <tr key={student.studentId}>
                <td>{student.name}</td>
                <td>{student.articlesRead}</td>
                <td>{student.totalViews}</td>
                <td>{Math.round(student.totalDuration / 60)}</td>
                <td>{student.avgCompletion}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherDashboard;