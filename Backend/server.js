require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const session = require('express-session')
const _connectMongo = require('connect-mongo')
// normalize different export shapes: prefer the class/function implementation
const MongoStoreImpl = _connectMongo.MongoStore ?? _connectMongo.default ?? _connectMongo
const cors = require('cors')

const authRoutes = require('./routes/auth')
const taskRoutes = require('./routes/tasks')

const app = express()

const PORT = process.env.PORT || 5000

app.use(express.json())

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true
}))

const mongoUrl = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/task-manager'

mongoose.connect(mongoUrl)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err))

app.use(session({
  secret: process.env.SESSION_SECRET || 'change_this_secret',
  resave: false,
  saveUninitialized: false,
  // support different connect-mongo versions / export shapes
  store: (() => {
    try {
      if (!MongoStoreImpl) throw new Error('connect-mongo not found')
      // If implementation provides a static create() (v4+), use it
      if (typeof MongoStoreImpl.create === 'function') {
        return MongoStoreImpl.create({ mongoUrl })
      }
      // If the package exports a factory function (older API)
      if (typeof MongoStoreImpl === 'function') {
        const Store = MongoStoreImpl(session)
        return new Store({ mongoUrl })
      }
      // As last resort, if exports object contains MongoStore class
      if (MongoStoreImpl && typeof MongoStoreImpl.MongoStore === 'function' && typeof MongoStoreImpl.MongoStore.create === 'function') {
        return MongoStoreImpl.MongoStore.create({ mongoUrl })
      }
      throw new Error('connect-mongo: unsupported export shape')
    } catch (err) {
      console.error('Failed to create MongoStore for sessions:', err)
      return undefined
    }
  })(),
  cookie: {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}))

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

app.get('/', (req, res) => res.send({ ok: true }))

app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
