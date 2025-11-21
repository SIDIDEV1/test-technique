import { useState, useEffect, useCallback } from 'react'
import { MetricsData, Task } from '@/types'
import { fetchMetrics, fetchTasks, updateTask } from '@/services'
import { toast } from 'sonner'

export function useDashboardData() {
  const [metrics, setMetrics] = useState<MetricsData | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      const [metricsData, tasksData] = await Promise.all([
        fetchMetrics(),
        fetchTasks()
      ])
      setMetrics(metricsData)
      setTasks(tasksData)
    } catch (err) {
      toast.error('Erreur de chargement des données')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleTaskUpdate = useCallback(
    async (id: number, done: boolean) => {
      try {
        const updatedTasks = await updateTask(id, done)
        setTasks(updatedTasks)
        toast.success(
          done
            ? 'Tâche marquée comme terminée'
            : 'Tâche marquée comme non terminée'
        )
      } catch (err) {
        toast.error('Erreur lors de la mise à jour de la tâche')
        console.error(err)
        await loadData()
      }
    },
    [loadData]
  )

  useEffect(() => {
    loadData()
  }, [loadData])

  return { metrics, tasks, loading, handleTaskUpdate }
}
