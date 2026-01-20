import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'

const Chat = () => {
  const navigate = useNavigate()

  // Dummy conversation data
  const messages = [
    { id: 1, text: "Hey! I saw we have a lot in common 😊", sender: 'them', time: '10:30 AM' },
    { id: 2, text: "Hi! Yes, I noticed that too! Love your photography work", sender: 'me', time: '10:32 AM' },
    { id: 3, text: "Thank you! Do you travel often?", sender: 'them', time: '10:33 AM' },
    { id: 4, text: "Yes! I'm planning a trip to Japan next month. Have you been?", sender: 'me', time: '10:35 AM' },
    { id: 5, text: "Not yet, but it's on my bucket list! Would love to hear about your plans", sender: 'them', time: '10:36 AM' },
  ]

  const sharedInterests = ['Photography', 'Travel', 'Music', 'Outgoing']

  return (
    <div className="min-h-screen flex flex-col relative">
      <FloatingHearts />
      <div className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <div className="card-glass border-b border-purple-card/20 p-4 flex items-center gap-3">
          <button
            onClick={() => navigate('/match')}
            className="text-text-muted text-xl hover:text-white transition-colors duration-300"
          >
            ←
          </button>
          <div className="flex-1">
            <h2 className="text-white font-light text-lg">Alex</h2>
            <p className="text-text-subtle text-xs">Online</p>
          </div>
        </div>

        {/* Shared Interests */}
        <div className="bg-purple-card/20 px-4 py-3 border-b border-purple-card/20">
          <p className="text-text-subtle text-xs mb-2 font-medium">Shared Interests</p>
          <div className="flex flex-wrap gap-2">
            {sharedInterests.map((interest) => (
              <span
                key={interest}
                className="px-2.5 py-1 bg-pink-accent/10 text-pink-accent rounded-lg text-xs border border-pink-accent/20"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-wine-dark/50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-lg px-4 py-2.5 ${
                  message.sender === 'me'
                    ? 'bg-pink-accent/15 text-white border border-pink-accent/20'
                    : 'bg-purple-card/30 text-white border border-purple-card/20'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className={`text-xs mt-1.5 ${message.sender === 'me' ? 'text-text-subtle' : 'text-text-subtle'}`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="card-glass border-t border-purple-card/20 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 bg-purple-card/40 text-white placeholder-text-subtle rounded-lg px-4 py-3 focus:outline-none focus:border focus:border-pink-accent/30 transition-all duration-300 border border-purple-card/20"
            />
            <button className="button-accent text-white px-6 py-3 rounded-lg font-medium button-subtle">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat
