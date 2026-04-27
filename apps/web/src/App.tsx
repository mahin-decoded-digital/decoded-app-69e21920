import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useMessageStore } from '@/store/messageStore'
import { Button } from '@/components/ui/button'

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<MainScreen />} />
    </Routes>
  )
}

function MainScreen() {
  const messages = useMessageStore(s => s.messages)
  const loading = useMessageStore(s => s.loading)
  const error = useMessageStore(s => s.error)
  const fetchMessages = useMessageStore(s => s.fetchMessages)
  const addMessage = useMessageStore(s => s.addMessage)

  useEffect(() => {
    fetchMessages()
  }, []) // Empty dependency array prevents infinite loops!

  const handleAddMessage = () => {
    addMessage(`Static text generated via backend API at ${new Date().toLocaleTimeString()}`)
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-8 font-sans">
      <div className="max-w-2xl mx-auto space-y-8">
        <header>
          <h1 className="text-4xl font-extrabold tracking-tight">Express API Backend</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            This page demonstrates the required backend integration features.
          </p>
        </header>

        <section className="space-y-4 bg-card border rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold border-b pb-2">1. Static text display & 2. Basic HTML structure</h2>
          <p className="text-base text-card-foreground">
            This block of text serves as the static text display requirement, placed inside a proper HTML structure (with header, section, and lists) utilizing Tailwind CSS.
          </p>
        </section>

        <section className="space-y-4 bg-card border rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold border-b pb-2">3. Button with backend action</h2>
          <p className="text-base text-muted-foreground mb-4">
            The button below connects to the new Express backend route to create and fetch messages.
          </p>
          
          <Button onClick={handleAddMessage} className="w-full sm:w-auto">
            Create Message
          </Button>
          
          <div className="mt-6 pt-4 border-t border-border/50">
            <h3 className="font-medium text-sm text-muted-foreground mb-3 uppercase tracking-wider">
              Messages from Backend API
            </h3>
            
            {error && (
              <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm font-medium">
                Error: {error}
              </div>
            )}
            
            {loading && !error && (
              <div className="text-sm text-muted-foreground animate-pulse">Loading messages...</div>
            )}
            
            {!loading && messages.length === 0 && !error && (
              <div className="text-sm text-muted-foreground italic bg-muted/50 p-4 rounded-md">
                No messages yet. Click the button above to add one to the database!
              </div>
            )}

            <ul className="space-y-3 mt-4">
              {messages.map((msg, idx) => (
                <li 
                  key={msg._id || idx} 
                  className="p-3 bg-muted/30 border border-border/50 rounded-md shadow-sm text-sm"
                >
                  {msg.text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}