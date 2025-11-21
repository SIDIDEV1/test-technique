import { API_ROUTES } from '@/constants'
import { MetricsData, Task } from '@/types'

export const fetchMetrics = async (): Promise<MetricsData> => {
  const response = await fetch(API_ROUTES.METRICS)
  if (!response.ok) throw new Error('Erreur metrics')
  return response.json()
}

export const fetchTasks = async (): Promise<Task[]> => {
  const response = await fetch(API_ROUTES.TASKS)
  if (!response.ok) throw new Error('Erreur tasks')
  return response.json()
}

/**
 * Met à jour le statut d'une tâche
 *
 * @param id L'identifiant de la tâche à mettre à jour
 * @param done Le nouveau statut de la tâche (terminée ou non)
 * @returns La liste complète des tâches mises à jour
 *
 * Si vous ajoutez le header `Content-Type: application/json` :
 * headers: { 'Content-Type': 'application/json' }
 * Alors vous devez modifier le fichier API côté serveur.
 *
 * @see src/pages/api/tasks/[id].ts pour la gestion du body
 */
export const updateTask = async (
  id: number,
  done: boolean
): Promise<Task[]> => {
  const response = await fetch(API_ROUTES.TASK_BY_ID(id), {
    method: 'PATCH',
    // headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done })
  })
  if (!response.ok) throw new Error('Erreur update')
  return response.json()
}
