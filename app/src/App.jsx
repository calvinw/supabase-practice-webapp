import { Navigate, Route, Routes } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// One page per address:
//   /          the todo list (only when signed in)
//   /signin    sign in (only when signed out)
//   /signup    create an account (only when signed out)

// Shown for the moment it takes to find out who is signed in.
function Checking() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <p className="text-slate-500">One moment…</p>
    </main>
  )
}

function OnlySignedIn({ children }) {
  const user = useUser()
  if (user === undefined) return <Checking />
  if (user === null) return <Navigate to="/signin" replace />
  return children
}

function OnlySignedOut({ children }) {
  const user = useUser()
  if (user === undefined) return <Checking />
  if (user !== null) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <OnlySignedIn>
            <TodosPage />
          </OnlySignedIn>
        }
      />
      <Route
        path="/signin"
        element={
          <OnlySignedOut>
            <SignInPage />
          </OnlySignedOut>
        }
      />
      <Route
        path="/signup"
        element={
          <OnlySignedOut>
            <SignUpPage />
          </OnlySignedOut>
        }
      />
    </Routes>
  )
}
