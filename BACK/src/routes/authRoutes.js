import express from 'express'
import { registerUser, profile } from '../controllers/authController.js'

const router = express.Router()

router.post('/register', registerUser)

router.post('/login', (req, res) => {
    console.log('Hiciste una petición a POST A /login')

    res.json({
        message: 'Hiciste una petición a POST A /login',
    })
})

router.post('/logout', (req, res) => {
    console.log('Hiciste una petición a POST A /logout')

    res.json({
        message: 'Hiciste una petición a POST A /logout',
    })
})

router.get('/profile', profile)

export default router
