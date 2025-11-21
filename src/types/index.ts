export interface Metric {
  title: string
  description: string
  progress?: number
  amount?: number
  unit?: string
}

export interface MetricsData {
  users: Metric
  time_logged: Metric
  revenue: Metric
  invoiced: Metric
}

export interface Task {
  id: number
  date: string
  title: string
  description: string
  done: boolean
  assigned_to?: string
}
