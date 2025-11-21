// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import fs from 'fs'
import path from 'path'
import { TaskType } from '.'

const dataFile = path.join(process.cwd(), 'src/pages/api/tasks/tasks-data.json') // j'etais obligé d'ajouté le src vu que j'ai changé la structure

/**
 * API Route pour mettre à jour une tâche spécifique
 *
 * @param req La requête HTTP (doit être PATCH)
 * @param res La réponse HTTP
 * @returns La liste complète des tâches après mise à jour
 *
 * AVEC `Content-Type: application/json` dans le fetch client :
 * Next.js parse automatiquement le body en objet JavaScript
 * req.body est déjà un objet : `{ done: true }`
 * Utiliser : `const { done } = req.body`
 *
 * SANS `Content-Type: application/json` dans le fetch client :
 * Next.js ne parse pas le body automatiquement
 * req.body est une string JSON : `'{"done":true}'`
 * Utiliser : `const { done } = JSON.parse(req.body)`
 * NE PAS utiliser : `const { done } = req.body` (done sera undefined)
 *
 * @see updateTask - pour la configuration du fetch client
 */
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<TaskType[]>
) {
  const { id } = req.query
  if (req.method === 'PATCH') {
    const fileData = fs.readFileSync(dataFile, 'utf-8')
    const tasks: TaskType[] = JSON.parse(fileData)

    const { done } = JSON.parse(req.body)

    const updatedTasks = tasks.map(task =>
      task.id === Number(id) ? { ...task, done } : task
    )

    fs.writeFileSync(dataFile, JSON.stringify(updatedTasks, null, 2))

    return res.status(200).json(updatedTasks)
  }
}
