import { Router } from 'express'
import { login } from '../controllers/auth.controller'

const router = Router()

// router.post('/register', register)

router.post('/login', login)
// router.post('/login', (req, res) => {
//   res.json({ message: 'Login route working' })
// })

// router.post('/register', (req, res) => {
//   res.json({ message: 'Register route working' })
// })

export default router
