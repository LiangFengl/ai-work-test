import { Router, type Request, type Response } from 'express'
import {
  getCommunityData,
  getDashboardData,
  getLearningData,
  getPlatformOverview,
  submitPractice,
} from '../data/platformData.js'

const router = Router()

router.get('/overview', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: getPlatformOverview(),
  })
})

router.get('/learn', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: getLearningData(),
  })
})

router.get('/dashboard', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: getDashboardData(req.query.userId as string | undefined),
  })
})

router.get('/community', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: getCommunityData(),
  })
})

router.post('/practice', (req: Request, res: Response) => {
  const result = submitPractice(req.body)

  if ('error' in result) {
    res.status(400).json({
      success: false,
      error: result.error,
    })
    return
  }

  res.status(200).json({
    success: true,
    data: result.feedback,
  })
})

export default router
