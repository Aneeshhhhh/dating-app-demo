import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'

const Landing = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center relative px-4">
      <FloatingHearts />
      <div className="relative z-10 w-full max-w-sm">
        <div className="card-glass rounded-2xl p-10 animate-fade-in-slow animate-card-breathe">
          <div className="text-center">
            <h1 className="text-3xl font-light text-white mb-3 tracking-tight">
              Dating App UI Demo
            </h1>
            <p className="text-text-muted text-base mb-10 leading-relaxed">
              Find the one that matches your vibe
            </p>
            <button
              onClick={() => navigate('/signup')}
              className="w-full button-accent text-white font-medium py-4 px-6 rounded-xl button-subtle"
            >
              Start Exploring
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
