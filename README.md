# AI Past Paper Analyzer & Smart Study Planner

## 🎯 Project Overview
A complete AI-powered web application that helps students analyze past exam papers, identify high-frequency topics, and generate smart study plans. Built for hackathons with modern UI and full-stack functionality.

## ✨ Features
- 📄 Upload & analyze past papers (PDF/images)
- 🤖 AI-powered topic frequency analysis
- 📊 Interactive charts (Chart.js)
- 📅 Automatic study plan generation
- 🔐 User authentication (JWT + bcrypt)
- 💾 MongoDB database
- 🎨 Modern glassmorphism UI with animations
- 📱 Fully responsive design
- 🌙 Dark mode toggle
- 🚀 Real-time upload progress & notifications

## 🛠️ Tech Stack
```
Frontend: HTML5, CSS3, Vanilla JavaScript, Chart.js
Backend: Node.js, Express.js
Database: MongoDB + Mongoose
AI: OpenAI API (mock implementation included)
File Processing: Multer, pdf-parse
Auth: JWT, bcrypt
```

## 🚀 Quick Setup
1. **Clone/Download** the project
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Setup Environment** (copy `.env.example` to `.env`):
   ```bash
   cp .env.example .env
   ```
4. **MongoDB**: 
   - Local: Start MongoDB service
   - Cloud: Use MongoDB Atlas (update `MONGO_URI`)
5. **OpenAI** (optional): Add your API key to `.env`
6. **Start the app**:
   ```bash
   npm start
   ```
7. **Open**: `http://localhost:5000`

## 📁 Project Structure
```
├── client/           # Frontend static files
│   ├── index.html
│   ├── style.css
│   └── app.js
├── server/           # Backend Node.js
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── middleware/
├── uploads/          # File uploads
├── .env.example
└── README.md
```

## 🎮 Demo Steps
1. Signup/Login
2. Upload past papers (PDF)
3. Upload syllabus (optional)
4. View AI analysis with charts
5. Get personalized study plan

## 🔧 Environment Variables
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/pastpaper-ai
JWT_SECRET=your-super-secret-jwt-key
OPENAI_API_KEY=sk-your-openai-key (optional)
```

## 🧪 Testing
```bash
npm test  # Add your tests here
```

## 🚀 Future Improvements
- [ ] Real-time collaboration
- [ ] Mobile app (PWA)
- [ ] More AI models (Gemini, Anthropic)
- [ ] Export study plan as PDF
- [ ] Question bank integration
- [ ] Advanced syllabus matching

## 🤝 Contributing
1. Fork the repo
2. Create feature branch
3. Submit PR

## 📄 License
MIT License - feel free to use & modify!

---
**Built with ❤️ for hackathons** | Demo: `localhost:5000`

