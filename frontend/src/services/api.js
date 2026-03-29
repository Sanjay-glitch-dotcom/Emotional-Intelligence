import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// Response interceptor for error handling
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message = error.response?.data?.error || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export const detectEmotion = (situation) =>
  api.post('/detect-emotion/', { situation }).then((r) => r.data);

export const generateResponse = (situation, emotion_data, emotion_id) =>
  api.post('/generate-response/', { situation, emotion_data, emotion_id }).then((r) => r.data);

export const conversationHelper = (messages, context = '', session_id) =>
  api.post('/conversation-helper/', { messages, context, session_id }).then((r) => r.data);

export const emergencyCheck = (text) =>
  api.post('/emergency-check/', { text }).then((r) => r.data);

export const startSimulation = (scenario, session_id) =>
  api.post('/simulate/', { action: 'start', scenario, session_id }).then((r) => r.data);

export const replyToSimulation = (session_id, user_reply) =>
  api.post('/simulate/', { action: 'reply', session_id, user_reply }).then((r) => r.data);

export default api;
