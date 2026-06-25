const API_BASE =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api'
    : 'https://coderizzengineers12.onrender.com/api';

const readJsonResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('application/json')) {
    throw new Error(
      'The activity API is not available yet. Restart or redeploy the backend server.'
    );
  }

  return response.json();
};

export const fetchActivityHeatmap = async (days = 365) => {
  const response = await fetch(`${API_BASE}/activity-heatmap?days=${days}`, {
    credentials: 'include',
  });
  const data = await readJsonResponse(response);
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Unable to load activity');
  }
  return {
    activity: data.activity,
    summary: data.summary,
  };
};

export const recordCourseView = (courseId, moduleId) => fetch(`${API_BASE}/activity-heatmap/course-view`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({ courseId, moduleId }),
});
