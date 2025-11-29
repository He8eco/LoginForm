import { useState } from 'react';
import { useForm } from 'react-hook-form';

interface LoginFormData {
  email: string;
  password: string;
}

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    console.log('Форма отправлена:', data);

    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const response = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });
      if (!response.ok) {
        throw new Error('Неверный логин или пароль');
      }

      const result = await response.json();
      console.log('Ответ от сервера:', result);
    } catch (error) {
      setError('ОШибка логина');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="w-full max-w-md mx-auto mb-8 rounded-xl border border-slate-700 bg-slate-900/70 p-6 shadow-lg"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h2 className="mb-4 text-xl font-semibold text-slate-100 sm:text-2xl">
        Вход
      </h2>
      <div className="mb-4">
        <label className="mb-1 block text-sm font-medium text-slate-200">
          Email:
          <input
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className={`w-full rounded-lg border bg-slate-700 px-3 py-2 text-slate-100 outline-none
          focus:border-blue-500 focus:ring-1 focus:ring-blue-500
          ${errors.password ? 'border-red-500' : 'border-slate-700'}`}
            {...register('email', {
              required: 'Email обязателен',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Введите корректный email',
              },
            })}
          />
        </label>
        {errors.email && (
          <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
        )}
      </div>
      <div className="mb-4">
        <label className="mb-1 block text-sm font-medium text-slate-200">
          Пароль:
          <input
            type="password"
            placeholder="Ваш пароль"
            autoComplete="current-password"
            className={`w-full rounded-lg border bg-slate-900 px-3 py-2 text-slate-100 outline-none
          focus:border-blue-500 focus:ring-1 focus:ring-blue-500
          ${errors.email ? 'border-red-500' : 'border-slate-700'}`}
            {...register('password', {
              required: 'Пароль обязателен',
              minLength: { value: 6, message: 'Минимум 6 символов' },
            })}
          />
        </label>
        {errors.password && (
          <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
        )}
      </div>
      <button
        type="submit"
        className="mt-2 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 active:bg-blue-700 disabled:opacity-60"
      >
        Войти
      </button>
      {loading && <p>Загружаем...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && !loading && !error && (
        <p style={{ color: 'green' }}>Успешно</p>
      )}
    </form>
  );
}
