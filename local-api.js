import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import handler from './api/chat.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// API route'unu tanımla
app.post('/api/chat', async (req, res) => {
  console.log('--- [Local API Server] İstek geldi:', req.body);
  
  // Vercel benzeri res objesi oluştur
  const mockRes = {
    status(code) {
      res.status(code);
      return this;
    },
    json(data) {
      res.json(data);
    }
  };
  
  try {
    await handler(req, mockRes);
  } catch (error) {
    console.error('--- [Local API Server] Hata:', error);
    res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`--- [Local API Server] http://localhost:${PORT} üzerinde çalışıyor`);
});
