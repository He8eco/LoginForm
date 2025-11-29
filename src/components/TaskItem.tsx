import type { Task, TaskId } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: TaskId) => void;
  onDelete: (id: TaskId) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span>{task.title}</span>
      <button onClick={() => onDelete(task.id)}>Удалить</button>
    </li>
  );
}
