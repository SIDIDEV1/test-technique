import { useDashboardData } from '@/hooks'
import {
  DashboardHeader,
  DashboardSkeleton,
  MetricsGrid,
  TaskTable
} from '@/containers'

export const DashboardContainer = () => {
  const { metrics, tasks, loading, handleTaskUpdate } = useDashboardData()

  if (loading) return <DashboardSkeleton />

  if (!metrics) return null

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container mx-auto space-y-8 max-w-7xl mx-auto">
        <DashboardHeader />
        <MetricsGrid metrics={metrics} />
        <TaskTable tasks={tasks} onTaskUpdate={handleTaskUpdate} />
      </div>
    </div>
  )
}
