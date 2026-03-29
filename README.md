# 🧠 EmpathyAI — Emotional Intelligence Application

An AI-powered full-stack application that helps users communicate with empathy and emotional intelligence in real-life situations.

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vite + React 18 |
| Backend | Django 4.2 + Django REST Framework |
| Database | MongoDB via MongoEngine |
| AI | Groq (llama-3.3-70b) or OpenAI (gpt-4o-mini) |
| Styling | Custom CSS — dark mode only |
| Routing | React Router v6 |

---

## 🗂️ Project Structure

```
EQ/
├── backend/                     # Django + MongoEngine
│   ├── emotional_backend/
│   │   ├── settings.py          # Django settings + MongoDB connection
│   │   ├── urls.py              # Root URL config
│   │   └── wsgi.py
│   ├── ai_app/
│   │   ├── models.py            # MongoEngine documents
│   │   ├── views.py             # API endpoint handlers
│   │   ├── urls.py              # App URL patterns
│   │   └── services/
│   │       ├── ai_base.py       # Groq/OpenAI routing
│   │       ├── emotion.py       # Emotion detection
│   │       ├── response.py      # Response generation
│   │       ├── simulator.py     # Conversation suggestions
│   │       └── emergency.py     # Crisis detection + simulation
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/                    # Vite + React
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx       # Navigation bar
│   │   │   ├── InputBox.jsx     # Situation input with examples
│   │   │   ├── ResponseCard.jsx # Empathetic response display
│   │   │   ├── EmotionBadge.jsx # Emotion tag component
│   │   │   ├── ChatUI.jsx       # Conversation helper chat
│   │   │   └── Simulator.jsx    # AI conversation simulator
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Main analysis page
│   │   │   ├── ConversationPage.jsx
│   │   │   ├── SimulatorPage.jsx
│   │   │   └── Learn.jsx        # EI learning center
│   │   ├── services/
│   │   │   └── api.js           # Axios API service layer
│   │   ├── App.jsx              # Root with routing
│   │   ├── main.jsx             # React entry point
│   │   └── index.css            # Global dark-mode design system
│   ├── public/
│   │   └── favicon.svg
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .env                         # Environment variables
└── README.md
```

---

## 🚀 Local Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB Atlas cluster (recommended) OR local MongoDB

---

### 1. Clone & configure environment

```bash
git clone <your-repo-url>
cd EQ
# Create .env file with your actual keys
```

Fill in `.env`:
```bash
AI_PROVIDER=groq
GROQ_API_KEY=your_groq_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/emotional_intelligence
DJANGO_SECRET_KEY=your-long-random-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

---

### 2. Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py runserver
```

Backend runs at: `http://localhost:8000`

Test it:
```bash
curl http://localhost:8000/api/health/
# → {"status": "ok", "message": "Emotional Intelligence API is running"}
```

---

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

The Vite dev server proxies `/api` requests to `http://localhost:8000` automatically.

---

## 🔌 API Reference

All endpoints accept/return JSON. Base URL: `/api/`

### `POST /api/detect-emotion/`
Detects emotions from a situation description.

**Request:**
```json
{ "situation": "My friend just lost his father today." }
```

**Response:**
```json
{
  "id": "mongo_doc_id",
  "primary_emotion": "grief",
  "detected_emotions": ["grief", "sadness", "shock"],
  "intensity": 0.85,
  "crisis_level": "none",
  "crisis_signals": [],
  "emotional_context": "The person is processing sudden bereavement...",
  "needs": ["presence", "validation", "comfort"]
}
```

---

### `POST /api/generate-response/`
Generates empathetic responses and what-not-to-say examples.

**Request:**
```json
{
  "situation": "My friend just lost his father today.",
  "emotion_data": { "primary_emotion": "grief", "intensity": 0.85, "needs": ["presence"] },
  "emotion_id": "optional_mongo_id"
}
```

**Response:**
```json
{
  "id": "mongo_doc_id",
  "responses": [
    { "text": "I'm so deeply sorry...", "approach": "presence", "why_it_works": "..." }
  ],
  "what_not_to_say": [
    { "text": "Everything happens for a reason.", "why_harmful": "...", "better_alternative": "..." }
  ],
  "tips": ["Be present", "Listen without agenda", "Check in again later"]
}
```

---

### `POST /api/conversation-helper/`
Provides context-aware reply suggestions for an ongoing conversation.

**Request:**
```json
{
  "messages": [
    { "role": "other", "content": "I just feel like nobody cares." },
    { "role": "user", "content": "I care. What's going on?" },
    { "role": "other", "content": "I don't know. Everything feels heavy." }
  ],
  "context": "",
  "session_id": "optional-uuid"
}
```

**Response:**
```json
{
  "session_id": "uuid",
  "suggestions": [
    { "text": "That heaviness sounds exhausting to carry...", "tone": "validating", "focus": "Acknowledgment" }
  ],
  "emotional_read": "Loneliness and emotional exhaustion",
  "conversation_insight": "They need to feel seen before anything else",
  "caution": null
}
```

---

### `POST /api/emergency-check/`
Detects crisis-level signals in text.

**Request:**
```json
{ "text": "I just don't see the point anymore." }
```

**Response:**
```json
{
  "crisis_level": "moderate",
  "detected_signals": ["hopelessness"],
  "recommended_actions": ["Check in gently", "Ask directly if they're safe"],
  "resources": [
    { "name": "iCall India", "contact": "9152987821", "description": "Free mental health helpline" }
  ],
  "message_to_user": "This person may be experiencing significant distress..."
}
```

---

### `POST /api/simulate/`
Runs the AI conversation simulator.

**Start simulation:**
```json
{ "action": "start", "scenario": "Your friend just lost their mother.", "session_id": "uuid" }
```

**Reply in simulation:**
```json
{ "action": "reply", "session_id": "uuid", "user_reply": "I'm so sorry. How are you holding up?" }
```

**Response (reply):**
```json
{
  "simulated_response": "I don't even know... I keep expecting her to call.",
  "feedback": {
    "empathy_score": 8.5,
    "tone_score": 9,
    "effectiveness_score": 8,
    "overall_score": 8.5,
    "strengths": ["Warm opening", "Open-ended question"],
    "improvements": ["Could acknowledge the loss more directly"],
    "coach_note": "Strong start — your presence is clear."
  },
  "overall_score": 8.5,
  "messages": [...],
  "scenario_complete": false
}
```

---

## 🤖 AI Prompt Architecture

Each service uses carefully engineered prompts:

| Service | Model Temp | Strategy |
|---|---|---|
| Emotion detection | 0.3 | Low temp for consistent classification |
| Response generation | 0.7 | Higher temp for varied, natural responses |
| Conversation helper | 0.7 | Context-aware, conversational |
| Emergency detection | 0.1 | Very low temp for safety-critical accuracy |
| Simulator | 0.7 | Balanced for realistic roleplay + coaching |

All AI services:
- Return structured JSON
- Have fallback responses if parsing fails
- Enforce empathetic, non-harmful tone constraints

---

## 🌐 Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build
# Deploy the dist/ folder to Vercel
```

Or use the Vercel CLI:
```bash
npx vercel --prod
```

Set environment variable in Vercel dashboard:
```
VITE_API_URL=https://your-backend.onrender.com/api
```

---

### Backend → Render

1. Create a new **Web Service** on [render.com](https://render.com)
2. Connect your GitHub repo
3. Set:
   - **Root directory:** `backend`
   - **Build command:** `pip install -r requirements.txt`
   - **Start command:** `gunicorn emotional_backend.wsgi:application --bind 0.0.0.0:$PORT`
4. Add environment variables from your `.env`

---

### Database → MongoDB Atlas (Recommended)

1. Create free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a database user with password
3. Get connection string from "Drivers" section
4. Update your `.env` with:
```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/emotional_intelligence
```

**Benefits:**
- ✅ No local installation required
- ✅ Free 512MB storage
- ✅ Automatic backups
- ✅ Better security

### Database → Local MongoDB (Alternative)

```bash
# Install MongoDB locally
# Windows: Download from mongodb.com
# macOS: brew install mongodb-community
# Linux: sudo apt-get install mongodb

# Start MongoDB service
mongod

# Use local URI in .env:
MONGODB_URI=mongodb://localhost:27017/emotional_intelligence
```

---

## 🔒 Safety & Ethics

- **No professional replacement:** The app explicitly states it does not replace therapy or professional help.
- **Crisis detection:** Every situation is checked for crisis signals. High-risk responses surface helpline numbers.
- **Prompt safety filters:** All AI prompts enforce empathetic, non-dismissive language constraints.
- **No data sold:** Sessions stored in MongoDB are for application functionality only.
- **Emergency resources:** India-specific (iCall, Vandrevala) + global (Crisis Text Line) resources included.

---

## 🎨 Design System

- **Font:** Instrument Serif (display) + DM Sans (body)
- **Theme:** Dark mode only (`--bg-base: #0a0a0f`)
- **Accent:** Violet (`#8b5cf6`) as primary action color
- **Motion:** CSS keyframe animations (`fadeIn`, `slideUp`, `pulse-ring`)
- **Responsive:** Mobile-first, tested at 320px → 1440px

---

## 📝 Getting a Groq API Key (Free)

1. Visit [console.groq.com](https://console.groq.com)
2. Sign up (free)
3. Go to **API Keys** → Create key
4. Paste into `.env` as `GROQ_API_KEY`

The app uses `llama-3.3-70b-versatile` — Groq's free tier supports ~14,400 requests/day.

---

## 🛠️ Development Tips

**Run both servers:**
```bash
# Terminal 1 (Backend)
cd backend
venv\Scripts\activate    # Windows
python manage.py runserver

# Terminal 2 (Frontend)
cd frontend
npm run dev
```

**Test the API directly:**
```bash
curl -X POST http://localhost:8000/api/detect-emotion/ \
  -H "Content-Type: application/json" \
  -d '{"situation": "My colleague looks really burned out lately."}'
```

**View MongoDB Data:**
- Atlas: Login to mongodb.com/atlas → Collections
- Local: Use MongoDB Compass (optional GUI)

**Common Issues:**
- **500 errors**: Check API keys in `.env`
- **CORS issues**: Verify frontend URL in `CORS_ALLOWED_ORIGINS`
- **MongoDB connection**: Ensure URI format is correct
- **Groq library**: Update with `pip install --upgrade groq`

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit: `git commit -m 'Add your feature'`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

*Built with care for emotional safety and genuine human connection.* ❤️