import { MetricsData } from '@/types'
import { MetricCard } from '@/containers'

interface MetricsGridProps {
  metrics: MetricsData
}

export const MetricsGrid = ({ metrics }: MetricsGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <MetricCard metric={metrics.users} />
      <MetricCard metric={metrics.time_logged} />
      <MetricCard metric={metrics.revenue} />
      <MetricCard metric={metrics.invoiced} />
    </div>
  )
}
