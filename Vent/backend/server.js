require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.listen(PORT, () => console.log('Backend running on', PORT));
