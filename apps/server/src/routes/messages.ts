import { Router } from 'express'
import { db } from '../lib/db.js'

const router = Router()

// GET /api/messages — list all
router.get('/', async (req, res) => {
  try {
    const messages = await db.collection('messages').find()
    res.json(messages)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' })
  }
})

// GET /api/messages/:id — get one
router.get('/:id', async (req, res) => {
  try {
    const message = await db.collection('messages').findById(req.params.id)
    if (!message) return res.status(404).json({ error: 'Not found' })
    res.json(message)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch message' })
  }
})

// POST /api/messages — create
router.post('/', async (req, res) => {
  try {
    const id = await db.collection('messages').insertOne(req.body)
    const message = await db.collection('messages').findById(id)
    res.status(201).json(message)
  } catch (error) {
    res.status(500).json({ error: 'Failed to create message' })
  }
})

// PUT /api/messages/:id — update
router.put('/:id', async (req, res) => {
  try {
    const ok = await db.collection('messages').updateOne(req.params.id, req.body)
    if (!ok) return res.status(404).json({ error: 'Not found' })
    const message = await db.collection('messages').findById(req.params.id)
    res.json(message)
  } catch (error) {
    res.status(500).json({ error: 'Failed to update message' })
  }
})

// DELETE /api/messages/:id — delete
router.delete('/:id', async (req, res) => {
  try {
    const ok = await db.collection('messages').deleteOne(req.params.id)
    if (!ok) return res.status(404).json({ error: 'Not found' })
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete message' })
  }
})

export default router