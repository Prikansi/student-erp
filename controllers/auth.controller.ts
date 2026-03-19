import { Request, Response, NextFunction } from 'express'
import { loginService } from '../services/auth.service'

// export const register = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//         const { name, email, password } = req.body
//         const user = await registerService(name, email, password)

//         res.status(201).json(user)

//     } catch (error) {
//         next(error)
//     }
// }


export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, role } = req.body

    const data = await loginService(name, email, password, role)

    res.json(data)
  } catch (error) {
    next(error)
  }
}