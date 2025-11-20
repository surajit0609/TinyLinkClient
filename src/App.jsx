import { Outlet, NavLink } from 'react-router-dom'
import HealthStatus from './components/HealthStatus'
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
          <NavLink to="/" className="font-bold text-xl">TinyLink</NavLink>
             <HealthStatus />
        </div>
      </header>
      <main className="max-w-4xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}
