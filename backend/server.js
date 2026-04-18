const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory data store for polls
let polls = [];

// Helper to find a poll by ID
const findPollById = (id) => polls.find(p => p.id === id);

// API Routes

// GET all polls
app.get('/api/polls', (req, res) => {
  res.json(polls.map(p => ({ id: p.id, question: p.question, options: p.options })));
});

// GET a single poll by ID
app.get('/api/polls/:id', (req, res) => {
  const { id } = req.params;
  const poll = findPollById(id);

  if (!poll) {
    return res.status(404).json({ message: 'Poll not found' });
  }
  res.json(poll);
});

// POST create a new poll
app.post('/api/polls', (req, res) => {
  const { question, options } = req.body;

  if (!question || !Array.isArray(options) || options.length < 2) {
    return res.status(400).json({ message: 'Invalid poll data. Question and at least two options are required.' });
  }

  const newPoll = {
    id: uuidv4(),
    question,
    options: options.map(optionText => ({
      id: uuidv4(),
      text: optionText,
      votes: 0,
    })),
  };

  polls.push(newPoll);
  res.status(201).json(newPoll);
});

// POST vote on a poll option
app.post('/api/polls/:id/vote', (req, res) => {
  const { id } = req.params;
  const { optionId } = req.body;

  const poll = findPollById(id);

  if (!poll) {
    return res.status(404).json({ message: 'Poll not found' });
  }

  const option = poll.options.find(opt => opt.id === optionId);

  if (!option) {
    return res.status(404).json({ message: 'Option not found' });
  }

  option.votes += 1;
  res.status(200).json({ message: 'Vote recorded successfully', poll });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Poll Creator Backend running on http://localhost:${PORT}`);
});

// Example initial data (optional)
// polls.push({
//   id: '1a2b3c4d-1e2f-3g4h-5i6j-7k8l9m0n1o2p',
//   question: 'Which is your favorite season?',
//   options: [
//     { id: 'opt1-a', text: 'Spring', votes: 5 },
//     { id: 'opt1-b', text: 'Summer', votes: 8 },
//     { id: 'opt1-c', text: 'Autumn', votes: 6 },
//     { id: 'opt1-d', text: 'Winter', votes: 3 }
//   ]
// });

// polls.push({
//   id: 'a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6',
//   question: 'What is the best pet?',
//   options: [
//     { id: 'opt2-a', text: 'Dog', votes: 12 },
//     { id: 'opt2-b', text: 'Cat', votes: 10 },
//     { id: 'opt2-c', text: 'Bird', votes: 3 },
//     { id: 'opt2-d', text: 'Fish', votes: 1 }
//   ]
// });
