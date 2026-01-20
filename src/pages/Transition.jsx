import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'

const Transition = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/match')
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      <FloatingHearts />
      <div className="relative z-10 text-center">
        <div className="text-6xl animate-pulse-heart mb-6" style={{ opacity: 0.4 }}>
          ❤️
        </div>
        <p className="text-text-muted text-base font-light animate-fade-in">
          Finding your match...
        </p>
      </div>
    </div>
  )
}

export default Transition
