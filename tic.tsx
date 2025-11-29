// export default function LoginForm() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<LoginFormData>();

//   const onSubmit = (data: LoginFormData) => {
//     console.log('Форма отправлена:', data);
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="max-w-md mx-auto mb-8 rounded-xl border border-slate-700 bg-slate-900/60 p-6 shadow-lg"
//     >
//       <h2 className="mb-4 text-xl font-semibold text-slate-100">Вход</h2>

//       {/* Email */}
//       <div className="mb-4">
//         <label className="mb-1 block text-sm font-medium text-slate-200">
//           Email
//         </label>
//         <input
//           type="email"
//           className={`w-full rounded-lg border bg-slate-900 px-3 py-2 text-slate-100 outline-none
//           focus:border-blue-500 focus:ring-1 focus:ring-blue-500
//           ${errors.email ? 'border-red-500' : 'border-slate-700'}`}
//           placeholder="you@example.com"
//           autoComplete="email"
//           {...register('email', {
//             required: 'Email обязателен',
//             pattern: {
//               value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//               message: 'Введите корректный email',
//             },
//           })}
//         />
//         {errors.email && (
//           <p className="mt-1 text-sm text-red-400">
//             {errors.email.message}
//           </p>
//         )}
//       </div>

//       {/* Password */}
//       <div className="mb-4">
//         <label className="mb-1 block text-sm font-medium text-slate-200">
//           Пароль
//         </label>
//         <input
//           type="password"
//           className={`w-full rounded-lg border bg-slate-900 px-3 py-2 text-slate-100 outline-none
//           focus:border-blue-500 focus:ring-1 focus:ring-blue-500
//           ${errors.password ? 'border-red-500' : 'border-slate-700'}`}
//           placeholder="Ваш пароль"
//           autoComplete="current-password"
//           {...register('password', {
//             required: 'Пароль обязателен',
//             minLength: {
//               value: 6,
//               message: 'Минимум 6 символов',
//             },
//           })}
//         />
//         {errors.password && (
//           <p className="mt-1 text-sm text-red-400">
//             {errors.password.message}
//           </p>
//         )}
//       </div>

//       <button
//         type="submit"
//         className="mt-2 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 active:bg-blue-700"
//       >
//         Войти
//       </button>
//     </form>
//   );
// }
