import React from 'react';
import PieChart from '../Charts/PieChart';
import { CHART_COLORS } from '../../utils/constants';

const StudentAnalytics = ({ readingTimeByCategory }) => {
  const chartData = {
    labels: readingTimeByCategory.map(c => c.category),
    datasets: [{
      data: readingTimeByCategory.map(c => c.time),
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

  return (
    <div className="chart-card">
      <h3>Reading Time by Category</h3>
      <div className="chart-container" style={{ height: '300px' }}>
        <PieChart data={chartData} />
      </div>
    </div>
  );
};

export default StudentAnalytics;