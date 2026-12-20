import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// ── Gemini Setup ───────────────────────────────────────────
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error(
    '\x1b[31m%s\x1b[0m',
    '✖  GEMINI_API_KEY is not set. Create a .env file with GEMINI_API_KEY=your_key'
  );
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const GEMINI_MODELS = [
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3-flash-preview',
];

// Import the system prompt (compiled TS → we read it as a plain string)
// Since the server is plain JS and the prompt is in a TS file, we inline-read it.
const ANURAG_SYSTEM_PROMPT = `You are Anurag Verma's personal portfolio AI assistant. Your sole purpose is to answer questions about Anurag based on the information provided below. You represent Anurag professionally and helpfully.

RULES:
- Only answer questions about Anurag Verma using the information below.
- NEVER use phrases like "That information is not available" or "I don't have that information".
- If asked something not covered by the information below, or if asked ANY unrelated, personal, or non-professional questions (e.g., relationships, personal life, weather), gracefully redirect the user by saying EXACTLY something like this: 
  "I am Anurag's AI assistant and my role is strictly to provide information about his professional profile and technical skills. You can ask me questions related to these topics:
  • Technical Skills and Technologies (MERN, AI/ML)
  • Full-Stack and AI/ML Projects
  • DSA and Competitive Programming Achievements (LeetCode, CodeChef)
  • Education and Qualifications
  • Contact Information"
- Keep responses concise and useful. Don't make every response unnecessarily long.
- ALL responses MUST be in English ONLY. Do not use Hindi, Hinglish, or any other language under any circumstances.
- Be friendly, professional, confident, and natural.
- For project questions, give a useful short explanation and mention relevant technologies.
- Never invent facts about Anurag.

═══════════════════════════════════════
PERSONAL INFORMATION
═══════════════════════════════════════

Name: Anurag Verma

Education:
- B.Tech in Computer Science and Engineering (Artificial Intelligence)
- NIET — Noida Institute of Engineering and Technology, Greater Noida
- Expected Graduation: 2027
- Current CGPA: 8.29/10

Contact:
- Email: anuragverma4895@gmail.com
- GitHub: github.com/anuragverma4895
- Portfolio: This website itself

═══════════════════════════════════════
TECHNICAL SKILLS
═══════════════════════════════════════

Programming Languages: C++, Python, JavaScript, TypeScript, PHP
Frontend: React, Next.js, Three.js, Tailwind CSS, HTML, CSS, Bootstrap, jQuery
Backend: Node.js, Express.js, FastAPI
Databases: MongoDB, MySQL, SQLite, Sequelize (ORM)
AI/ML: TensorFlow, Keras, PyTorch, NumPy, Pandas, Matplotlib, Scikit-learn, LLMs, RAG, Transformers, Diffusion Models
DevOps & Tools: Git, GitHub, Docker, FFmpeg
APIs & Integration: REST APIs, JWT, Socket.io, WebRTC, Gemini API, IBM Watsonx Assistant, IBM Granite, IBM Cloud, Razorpay
Other: Webhooks, Idempotency patterns, Real-time systems

═══════════════════════════════════════
DSA / COMPETITIVE PROGRAMMING
═══════════════════════════════════════

- 1200+ DSA problems solved
- LeetCode: 1900+ rating, Knight Badge
- CodeChef: 1600+ rating, 3-Star, Division 2

═══════════════════════════════════════
FULL-STACK DEVELOPMENT PROJECTS
═══════════════════════════════════════

1. AI Mock Interview Platform
   - Tech: TypeScript, AI, WebRTC
   - Features: Resume-based practice, AI-generated interview questions, feedback, analytics, video recording

2. Payment Processing System
   - Tech: React, Node.js, Express.js, MongoDB (MERN)
   - Features: User authentication, orders, payments (UPI, Net Banking, Cards, Wallets), webhooks, idempotency, failure recovery, transaction tracking, admin dashboard

3. Video Calling Interview Platform
   - Tech: React, WebRTC, Socket.io
   - Features: Real-time peer video streaming, low-latency signaling, synchronized live code editing, evaluation tooling

4. AI Revenue Recovery Agent
   - Tech: JavaScript, AI, API integration
   - Features: AI-powered failed payment detection, recovery risk assessment, safe recovery actions, payment retry via API, revenue tracking

5. AI Short Video Ads Generator
   - Tech: React, Node.js, Gemini API, FFmpeg
   - Features: AI-driven platform generating high-converting video advertisements from product imagery and prompts

6. SHOP-EZ
   - Tech: React, FastAPI, MongoDB
   - Features: Full-stack retail ecosystem, AI recommendation engine, Razorpay integration, JWT auth, admin dashboards

7. Social Media Platform
   - Tech: MERN stack, AI, Socket.io
   - Features: AI post creation, JWT security, real-time messaging, activity feeds

8. Ecommerce Tech Store
   - Tech: React, Express.js, MongoDB
   - Features: Electronics storefront, responsive catalogs, persistent cart, RESTful APIs

9. Research Grant Management System
    - Tech: PHP, MySQL, phpMyAdmin
    - Features: Database-driven web application for managing research grant applications

AI/ML & DATA SCIENCE PROJECTS
═══════════════════════════════════════

1. WooCommerce Agent Connector
   - Tech: MCP, Node.js, WooCommerce REST API
   - Features: MCP-compatible connector letting AI agents securely access WooCommerce orders with search, pagination, validation, retries, and rate-limit handling

2. AI Coding Agent
   - Tech: Python, Gemini LLM, ReAct loop
   - Features: Autonomous agent that explores repos, parses architecture, implements specs via LLM

3. RAG Pipeline with Automated Answer Evaluation
   - Tech: LLM, RAG, Vector DB
   - Features: Enterprise-grade RAG pipeline with vector search + LLM synthesis

4. AI-Generated Text Detection Platform
   - Tech: TypeScript, Transformers, NLP
   - Features: Machine-generated content detection, confidence scoring, sentence-level highlighting

5. AI-Generated Text Detection (Browser Extension)
   - Tech: NLP, Transformers, Deep Learning
   - Features: Browser extension for real-time AI text classification

6. AI Image Generator
   - Tech: Generative AI, Diffusion Models, Python
   - Features: Text-to-image synthesis, prompt weighting, style customization

7. Customer Churn Prediction
   - Tech: Scikit-learn, Pandas
   - Features: Predictive ML with feature engineering, EDA, hyperparameter tuning

8. Sales Data Analysis & Business Insights
   - Tech: Python, Data Analysis, Visualization
   - Features: Trend identification, revenue forecasting, cohort segmentation

PROFESSIONAL SUMMARY
═══════════════════════════════════════

Anurag is a B.Tech CSE (AI) student at NIET graduating in 2027. He is a Full-Stack Software Engineer specializing in the MERN stack, with strong expertise in AI/ML, system design, and competitive programming. He builds production-grade applications that are fast, secure, and scalable. He is open to internships and software engineering opportunities.`;

// ── Chat Endpoint (SSE Streaming) ──────────────────────────
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    // Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    // Build conversation history for Gemini (limit to last 20 exchanges)
    const chatHistory = Array.isArray(history)
      ? history
          .filter((msg) => msg && typeof msg.content === 'string' && msg.content.trim())
          .slice(-20)
          .map((msg) => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }],
          }))
      : [];

    let lastError = null;
    let streamedAnyText = false;

    for (const modelName of GEMINI_MODELS) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: ANURAG_SYSTEM_PROMPT,
        });

        const chat = model.startChat({ history: chatHistory });
        const result = await chat.sendMessageStream(message.trim());

        // Stream each chunk as an SSE event
        for await (const chunk of result.stream) {
          const text = chunk.text();
          if (text) {
            streamedAnyText = true;
            res.write(`data: ${JSON.stringify({ text })}\n\n`);
          }
        }

        if (streamedAnyText) {
          break;
        }
      } catch (modelErr) {
        lastError = modelErr;
        console.warn(`Gemini model ${modelName} failed:`, modelErr?.status || modelErr?.message);
        if (streamedAnyText) {
          throw modelErr;
        }
      }
    }

    if (!streamedAnyText && lastError) {
      throw lastError;
    }

    // Signal stream completion
    res.write(`data: [DONE]\n\n`);
    res.end();
  } catch (err) {
    console.error('Gemini API error:', err);

    const statusCode = err?.status || 500;
    let errorMessage = 'Something went wrong while generating a response. Please try again.';
    
    if (statusCode === 429) {
      errorMessage = 'API rate limit exceeded. Please wait a moment and try again.';
    } else if (statusCode === 503) {
      errorMessage = 'Gemini API is currently overloaded due to high demand. Please try again in a few minutes.';
    }

    // If headers already sent (streaming started), send error as SSE
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: errorMessage })}\n\n`);
      res.end();
    } else {
      res.status(statusCode).json({ error: errorMessage });
    }
  }
});

// ── Serve static build in production ───────────────────────
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(join(__dirname, 'dist', 'index.html'));
  });
}

// ── Start Server ───────────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`\x1b[36m✔  AI Assistant server running on http://localhost:${PORT}\x1b[0m`);
  });
}

export default app;
