const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { query } = require('./db');
const axios = require('axios');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

// Helper to escape single quotes for SQLite
const escape = (str) => typeof str === 'string' ? str.replace(/'/g, "''") : str;

// Middleware for auth
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Forbidden' });
        req.user = user;
        next();
    });
};

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// Auth Endpoints
app.post('/api/auth/signup', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const id = uuidv4();
    const passwordHash = await bcrypt.hash(password, 10);

    try {
        query(`INSERT INTO users (id, email, password_hash) VALUES ('${id}', '${escape(email)}', '${passwordHash}')`);
        res.status(201).json({ message: 'User created' });
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: 'User already exists or other error' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const users = query(`SELECT * FROM users WHERE email = '${escape(email)}'`);
        if (users.length === 0) return res.status(401).json({ error: 'Invalid credentials' });

        const user = users[0];
        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) return res.status(401).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
        res.json({ token, user: { id: user.id, email: user.email } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Resume Endpoints
app.post('/api/resumes', authenticateToken, async (req, res) => {
    const { title } = req.body;
    const id = uuidv4();
    try {
        query(`INSERT INTO resumes (id, user_id, title) VALUES ('${id}', '${req.user.id}', '${escape(title)}')`);
        res.status(201).json({ id, title });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/resumes', authenticateToken, async (req, res) => {
    try {
        const resumes = query(`SELECT * FROM resumes WHERE user_id = '${req.user.id}'`);
        res.json(resumes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/resumes/:id', authenticateToken, async (req, res) => {
    try {
        const resumes = query(`SELECT * FROM resumes WHERE id = '${req.params.id}' AND user_id = '${req.user.id}'`);
        if (resumes.length === 0) return res.status(404).json({ error: 'Resume not found' });
        res.json(resumes[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/resumes/:id', authenticateToken, async (req, res) => {
    const { title, content } = req.body;
    try {
        const contentStr = content ? JSON.stringify(content) : null;
        query(`UPDATE resumes SET title = '${escape(title)}', content = ${contentStr ? "'" + escape(contentStr) + "'" : 'NULL'}, updated_at = CURRENT_TIMESTAMP WHERE id = '${req.params.id}' AND user_id = '${req.user.id}'`);
        res.json({ message: 'Resume updated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// AI Generation Endpoint
app.post('/api/resumes/:id/generate', authenticateToken, async (req, res) => {
    const { prompt } = req.body;
    const apiKey = process.env.GROQ_API_KEY || process.env.OPENROUTER_API_KEY;

    if (!apiKey) return res.status(500).json({ error: 'AI API key not configured' });

    try {
        // Using OpenRouter as it provides access to many models including Groq ones
        const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
            model: 'google/gemini-2.0-flash-001', // Free-ish model or whatever is available
            messages: [{ role: 'user', content: `Generate a professional resume content for: ${prompt}. Return JSON format with sections: summary (string), experience (array of objects), skills (array of strings), education (array of objects).` }],
            response_format: { type: 'json_object' }
        }, {
            headers: { 
                'Authorization': `Bearer ${apiKey}`, 
                'Content-Type': 'application/json',
                'HTTP-Referer': 'https://ai-resume-builder.com',
                'X-Title': 'AI Resume Builder'
            }
        });

        const aiContent = response.data.choices[0].message.content;
        query(`UPDATE resumes SET content = '${escape(aiContent)}', updated_at = CURRENT_TIMESTAMP WHERE id = '${req.params.id}' AND user_id = '${req.user.id}'`);
        
        res.json({ content: JSON.parse(aiContent) });
    } catch (error) {
        console.error('AI Error:', error.response?.data || error.message);
        res.status(500).json({ error: 'AI generation failed' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
