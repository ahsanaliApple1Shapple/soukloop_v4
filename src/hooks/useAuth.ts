import useSWR from 'swr'
import { signIn, signOut, useSession } from 'next-auth/react'
import type { User, LoginDto, CreateUserDto } from '../types/api'

interface AuthState {
  user: User | null
  isLoading: boolean
  isError: boolean
  error: Error | null
}

interface AuthActions {
  login: (data: LoginDto) => Promise<void>
  register: (data: CreateUserDto) => Promise<void>
  logout: () => Promise<void>
}

export function useAuth(): AuthState & AuthActions {
  // Use NextAuth session
  const { data: session, status } = useSession()

  // Login function using NextAuth signIn
  const loginUser = async (data: LoginDto) => {
    const result = await signIn('credentials', {
      email: data.email,
      password: data.password,
      redirect: false
    })

    if (result?.error) {
      throw new Error(result.error)
    }

    if (!result?.ok) {
      throw new Error('Login failed')
    }
  }

  // Register function - still uses custom API
  const registerUser = async (data: CreateUserDto) => {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Registration failed')
    }

    // After successful registration, automatically sign in
    await signIn('credentials', {
      email: data.email,
      password: data.password,
      redirect: false
    })
  }

  // Logout function using NextAuth signOut
  const logoutUser = async () => {
    await signOut({ redirect: false })
  }

  // Convert NextAuth session to our User type
  const user: User | null = session?.user ? {
    id: session.user.id,
    email: session.user.email,
    username: session.user.name || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    role: session.user.role
  } : null

  return {
    // State
    user,
    isLoading: status === 'loading',
    isError: status === 'unauthenticated',
    error: null,

    // Actions
    login: loginUser,
    register: registerUser,
    logout: logoutUser
  }
}

// Example usage:
/*
import { useAuth } from 'src/hooks/useAuth'

function LoginForm() {
  const { user, isLoading, isError, error, login } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login(formData)
      // User will be automatically updated in the hook
    } catch (err) {
      console.error('Login failed:', err)
    }
  }

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error: {error?.message}</div>

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Email"
      />
      <input
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  )
}

function UserProfile() {
  const { user, logout } = useAuth()

  if (!user) return <div>Please log in</div>

  return (
    <div>
      <h1>Welcome, {user.username}!</h1>
      <button onClick={() => logout()}>Logout</button>
    </div>
  )
}
*/
