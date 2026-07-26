import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../features/auth/authSlice';
import { useAppDispatch } from '../hooks/reduxHooks';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false)

  const dispatch = useAppDispatch()
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setIsSubmitting(true)
    dispatch(loginSuccess({ id: '01', name: email.split('@')[0], email }))
    navigate('/dashboard')
  }
  return (
    <div className='flex min-h-[80vh] items-center justify-center px-4'>
      <form
        onSubmit={handleSubmit}
        className='w-full max-w-sm rounded bg-suface-2 p-8
      shadow-sm ring-1 ring-slate-100'>
        <h1 className='mb-6 text-center text-2xl font-bold text-slate-800'>
          Login
        </h1>

        {error && (
          <p className='mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm'>
            {error}
          </p>
        )}

        <div>
          <label className='mb-1 block text-sm font-medium text-slate-600'>Email</label>
          <input className='mb-4 w-full rounded-lg border 
          border-slate-200 px-3 py-2.5 outline-none focus:border-brand-500'
            placeholder='exemple@gmail.com'
            type='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className='mb-1 block text-sm font-medium text-slate-600'>Password</label>
          <input className='mb-4 w-full rounded-lg border 
          border-slate-200 px-3 py-2.5 outline-none focus:border-brand-500'
            placeholder={"\u2022".repeat(6)}
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type='submit'
          disabled={isSubmitting || !email.trim() || !password.trim()}
          className="w-full rounded-lg bg-brand-500 py-3 font-semibold text-white
           hover:bg-brand-600 disabled:cursor-not-allowed 
           disabled:opacity-50">
          {isSubmitting ? ' Logging in...' : 'Login'}
        </button>

      </form>
    </div>
  )
}