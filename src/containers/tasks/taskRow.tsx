import { Task } from '@/types'
import { Badge, Checkbox, TableCell, TableRow } from '@/components'
import { formatDate, cn } from '@/lib'

interface TaskRowProps {
  task: Task
  onTaskUpdate: (id: number, done: boolean) => Promise<void>
}

export function TaskRow({ task, onTaskUpdate }: TaskRowProps) {
  return (
    <TableRow className={cn(task.done && 'bg-gray-50')}>
      <TableCell>
        <Checkbox
          checked={task.done}
          onCheckedChange={checked => onTaskUpdate(task.id, checked as boolean)}
        />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'font-medium',
              task.done && 'line-through text-gray-400'
            )}
          >
            {task.title}
          </span>
          {task.done && <Badge variant="secondary">Terminée</Badge>}
        </div>
      </TableCell>
      <TableCell className={cn(task.done && 'text-gray-400')}>
        {task.description}
      </TableCell>
      <TableCell className={cn(task.done && 'text-gray-400')}>
        {formatDate(task.date)}
      </TableCell>
      <TableCell className={cn(task.done && 'text-gray-400')}>
        {task.assigned_to || '-'}
      </TableCell>
    </TableRow>
  )
}
