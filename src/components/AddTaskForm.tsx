import { useState, type FormEvent } from 'react';

interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue('');
  };
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="что нужно сделать?"
        aria-label="Новая задача"
        style={{ flex: 1, padding: '8px 10px' }}
      />
      <button type="submit" disabled={!value.trim()}>
        Добавить
      </button>
    </form>
  );
}
