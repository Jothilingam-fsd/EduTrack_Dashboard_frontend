import React from 'react';
import BarChart from '../Charts/BarChart';
import PieChart from '../Charts/PieChart';
import LineChart from '../Charts/LineChart';
import { CHART_COLORS } from '../../utils/constants';

const TeacherAnalytics = ({ articlesWithViews, categoryViews, dailyEngagement }) => {
  // Articles vs Views - Bar Chart Data
  const barChartData = {
    labels: articlesWithViews.slice(0, 10).map(a => a.title.substring(0, 20) + '...'),
    datasets: [{
      label: 'Views',
      data: articlesWithViews.slice(0, 10).map(a => a.views),
      backgroundColor: CHART_COLORS.primary,
    }]
  };

  // Category Distribution - Pie Chart Data
  const pieChartData = {
    labels: categoryViews.map(c => c.category),
    datasets: [{
      data: categoryViews.map(c => c.totalViews),
      backgroundColor: [
        CHART_COLORS.primary,
        CHART_COLORS.secondary,
        CHART_COLORS.success,
        CHART_COLORS.warning,
        CHART_COLORS.info,
        CHART_COLORS.danger
      ]
    }]
  };

  // Daily Engagement - Line Chart Data
  const lineChartData = {
    labels: dailyEngagement.map(d => new Date(d.date).toLocaleDateString()),
    datasets: [{
      label: 'Views',
      data: dailyEngagement.map(d => d.views),
      borderColor: CHART_COLORS.primary,
      backgroundColor: 'rgba(102, 126, 234, 0.1)',
      tension: 0.4
    }]
  };

  return (
    <div className="charts-grid">
      <div className="chart-card">
        <h3>Top Articles by Views</h3>
        <div className="chart-container">
          <BarChart data={barChartData} />
        </div>
      </div>

      <div className="chart-card">
        <h3>Category Distribution</h3>
        <div className="chart-container">
          <PieChart data={pieChartData} />
        </div>
      </div>

      <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
        <h3>Daily Engagement Trends</h3>
        <div className="chart-container">
          <LineChart data={lineChartData} />
        </div>
      </div>
    </div>
  );
};

export default TeacherAnalytics;




