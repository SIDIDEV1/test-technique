import { Metric } from '@/types'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components'
import { Progress } from '@/components'
import { formatAmount } from '@/lib'

interface MetricCardProps {
  metric: Metric
}

export const MetricCard = ({ metric }: MetricCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{metric.title}</CardTitle>
        <CardDescription>{metric.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {metric.amount !== undefined && (
          <div className="text-3xl font-bold">
            {formatAmount(metric.amount, metric.unit)}
          </div>
        )}
        {metric.progress !== undefined && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Progression</span>
              <span className="font-semibold">{metric.progress}%</span>
            </div>
            <Progress value={metric.progress} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
