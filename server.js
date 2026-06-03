const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// In-memory leaderboard
let leaderboard = {
  endless: [],
  timed: [],
};

// Get leaderboard
app.get('/api/leaderboard/:mode', (req, res) => {
  const { mode } = req.params;
  const scores = leaderboard[mode] || [];
  res.json(scores.sort((a, b) => b.score - a.score).slice(0, 20));
});

// Submit score
app.post('/api/leaderboard/:mode', (req, res) => {
  const { mode } = req.params;
  const { name, score, time } = req.body;

  if (!name || score === undefined) {
    return res.status(400).json({ error: 'Name and score are required' });
  }

  if (!leaderboard[mode]) leaderboard[mode] = [];

  leaderboard[mode].push({
    name: name.substring(0, 20),
    score: Number(score),
    time: time || 0,
    date: new Date().toISOString(),
  });

  const sorted = leaderboard[mode].sort((a, b) => b.score - a.score).slice(0, 20);
  leaderboard[mode] = sorted;

  res.json({ success: true, rank: sorted.findIndex(e => e.name === name && e.score === score) + 1 });
});

// Game stats
app.get('/api/stats', (req, res) => {
  const totalEndless = leaderboard.endless.length;
  const totalTimed = leaderboard.timed.length;
  const bestEndless = leaderboard.endless[0]?.score || 0;
  const bestTimed = leaderboard.timed[0]?.score || 0;
  res.json({ totalEndless, totalTimed, bestEndless, bestTimed });
});

// Catch-all
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🏎️  ASPHALT RUSH server running at http://localhost:${PORT}`);
});
