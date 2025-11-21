// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import tasks from './tasks-data.json'

export type TaskType = {
  id: number
  date: string
  title: string
  description: string
  done: boolean
  assigned_to?: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<TaskType[]>
) {
  if (req.method === 'GET') {
    res.status(200).json(tasks)
  }
}
