import { Router, type Request, type Response } from 'express'
import { getPublicUserById, loginUser, registerUser } from '../data/platformData.js'

const router = Router()

router.post('/register', async (req: Request, res: Response): Promise<void> => {
  const result = registerUser(req.body)

  if ('error' in result) {
    res.status(400).json({
      success: false,
      error: result.error,
    })
    return
  }

  res.status(201).json({
    success: true,
    token: result.token,
    user: result.user,
  })
})

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  const result = loginUser(req.body)

  if ('error' in result) {
    res.status(401).json({
      success: false,
      error: result.error,
    })
    return
  }

  res.status(200).json({
    success: true,
    token: result.token,
    user: result.user,
  })
})

router.post('/logout', async (_req: Request, res: Response): Promise<void> => {
  res.status(200).json({
    success: true,
    message: '已退出登录。',
  })
})

router.get('/session', async (req: Request, res: Response): Promise<void> => {
  const user = getPublicUserById(req.query.userId as string | undefined)

  res.status(200).json({
    success: true,
    user,
  })
})

export default router
