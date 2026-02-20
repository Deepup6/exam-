const express = require('express')
const Task = require('../models/Task')
const auth = require('../middleware/auth')

const router = express.Router()

router.use(auth)

router.get('/', async (req, res) => {
  const tasks = await Task.find({ user: req.session.userId }).sort({ createdAt: -1 })
  res.json({ ok: true, tasks })
})

router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body
    if (!title) return res.status(400).json({ error: 'Title required' })
    const task = new Task({ user: req.session.userId, title, description })
    await task.save()
    res.json({ ok: true, task })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

router.get('/:id', async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.session.userId })
  if (!task) return res.status(404).json({ error: 'Not found' })
  res.json({ ok: true, task })
})

router.put('/:id', async (req, res) => {
  const updates = req.body
  const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.session.userId }, updates, { new: true })
  if (!task) return res.status(404).json({ error: 'Not found' })
  res.json({ ok: true, task })
})

router.delete('/:id', async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.session.userId })
  if (!task) return res.status(404).json({ error: 'Not found' })
  res.json({ ok: true })
})

module.exports = router
