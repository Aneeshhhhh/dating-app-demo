import { useEffect, useState } from 'react'

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const createHeart = () => {
      const heart = {
        id: Math.random(),
        left: Math.random() * 100,
        drift: (Math.random() * 24 - 12).toFixed(1),
        delay: Math.random() * 8,
        duration: 30 + Math.random() * 20,
        size: 7 + Math.random() * 10,
      }
      return heart
    }

    const initialHearts = Array.from({ length: 6 }, createHeart)
    setHearts(initialHearts)

    const interval = setInterval(() => {
      setHearts((prev) => {
        const newHearts = prev.slice(1)
        newHearts.push(createHeart())
        return newHearts
      })
    }, 6500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-accent"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            fontSize: `${heart.size}px`,
            opacity: '0.05',
            animation: `float-up ${heart.duration}s ease-out ${heart.delay}s forwards`,
            ['--drift']: `${heart.drift}px`,
          }}
        >
          ❤️
        </div>
      ))}
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.05;
          }
          50% {
            opacity: 0.075;
          }
          100% {
            transform: translateY(-100vh) translateX(var(--drift)) rotate(160deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

export default FloatingHearts

