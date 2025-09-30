// route/messages.js
import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

// --- Schema & Model ---
const messageSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    sender: { type: String, default: 'Anonymous' },
  },
  { timestamps: true }
);

const Message =
  mongoose.models.Message || mongoose.model('Message', messageSchema);

// --- ROUTES ---

// GET all messages
router.get('/', async (_req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving messages' });
  }
});

// GET a specific message by ID
router.get('/:id', async (req, res) => {
  try {
    const message = await Message.find().populate('sender');
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json(message);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid message ID' });
    }
    res.status(500).json({ message: 'Error retrieving message' });
  }
});


// POST new message
router.post('/', async (req, res) => {
  try {
    const { text, sender } = req.body || {};
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ message: '"text" is required (string)' });
    }
    const newMessage = await Message.create({ text, sender });
    res.status(201).json(newMessage);
  } catch (error) {
    console.error('POST /api/messages error:', error); // <-- see server console
    const status = error.name === 'ValidationError' ? 400 : 500;
    res.status(status).json({ message: error.message });
  }
});

// PUT update by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedMessage = await Message.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedMessage) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json(updatedMessage);
  } catch (error) {
    res.status(400).json({ message: 'Error updating message', error });
  }
});

// DELETE by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedMessage = await Message.findByIdAndDelete(req.params.id);
    if (!deletedMessage) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json({ message: 'Message deleted successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting message', error });
  }
});

export default router;
