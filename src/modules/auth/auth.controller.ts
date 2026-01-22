import { Request, Response } from 'express'
import { login } from './auth.service'

export async function loginController(req: Request, res: Response) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' })
    }

    const result = await login(email, password)

    return res.json(result)
  } catch (error) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }
}

