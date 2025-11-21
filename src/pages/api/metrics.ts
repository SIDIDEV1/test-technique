// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import metrics from './metrics-data.json'

export type MetricType = {
  title: string
  description: string
  progress?: number
  amount?: number
  unit?: string
}

export type MetricsDataType = {
  users: MetricType
  time_logged: MetricType
  revenue: MetricType
  invoiced: MetricType
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<MetricsDataType>
) {
  res.status(200).json(metrics)
}
