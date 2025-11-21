import { Task } from '@/types'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow as TableRowUI,
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@/components'
import { TaskRow } from '@/containers'

interface TaskTableProps {
  tasks: Task[]
  onTaskUpdate: (id: number, done: boolean) => Promise<void>
}

export function TaskTable({ tasks, onTaskUpdate }: TaskTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tâches du projet</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRowUI>
              <TableHead className="w-12">Statut</TableHead>
              <TableHead>Titre</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Assigné à</TableHead>
            </TableRowUI>
          </TableHeader>
          <TableBody>
            {tasks.map(task => (
              <TaskRow key={task.id} task={task} onTaskUpdate={onTaskUpdate} />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
