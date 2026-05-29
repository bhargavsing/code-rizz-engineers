import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';

export default function AssistantBot() {
    
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Stores thread conversation with roles matching what the AI model expects
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Stuck or confused? Ask me about courses, coding tracks, projects, or career guidance." }
  ]);

  const chatEndRef = useRef(null);

  // Auto-scrolls the chat window to the newest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Point this directly to your local or deployed backend server endpoint
      const response = await fetch('https://coderizzengineers12.onrender.com/api/chat'|| 'http://localhost:5000/api/chat'  , {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: input,
          chatHistory: messages // Sends the thread history along so the model retains context
        }),
      });
      
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble reaching the core server. Please try again in a moment!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans text-white">
      {/* Floating Toggle Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none flex items-center justify-center overflow-hidden"
      >
        {isOpen ? (
          <X size={24} />
        ) : (
          /* Small preview avatar inside the closed bubble launcher */
          <img 
            src="/ab.jpg" 
            alt="Open Chat" 
            className="w-7 h-7 rounded-full object-cover border border-black/20"
          />
        )}
      </button>

      {/* Floating Chat Panel Surface Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-80 sm:w-96 h-[500px] rounded-2xl bg-[#0b140f] border border-[#162e22] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Widget Brand Header */}
            <div className="px-5 py-4 bg-[#112219] border-b border-[#162e22] flex items-center gap-3">
              {/* Profile Image Frame */}
              <div className="relative w-10 h-10 rounded-full border border-emerald-500/30 overflow-hidden bg-[#050a07] flex-shrink-0">
                <img 
                  src="/ab.jpg" 
                  alt="RizzAI Assistant" 
                  className="w-full h-full object-cover"
                />
                {/* Active online status indicator bubble */}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#112219]" />
              </div>
              
              <div>
                <h4 className="font-bold text-sm text-[#f2fcf7]">Rizz AI</h4>
                <p className="text-[11px] text-emerald-400/70 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Syllabus Knowledge Base Connected
                </p>
              </div>
            </div>

            {/* Scrollable Chat Feed Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[360px] scrollbar-thin select-text">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
                  
                  {/* Render mini-avatar bubble to left side of incoming assistant messages */}
                  {msg.role !== 'user' && (
                    <img 
                      src="/ab.jpg" 
                      alt="" 
                      className="w-6 h-6 rounded-full object-cover border border-[#162e22] flex-shrink-0 mb-1" 
                    />
                  )}
                  
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-none'
                        : 'bg-[#162e22] text-[#f2fcf7] rounded-bl-none border border-[#1a3829]'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {/* Typing State Loader Row */}
              {isLoading && (
                <div className="flex justify-start items-end gap-2">
                  <img 
                    src="/ab.jpg" 
                    alt="" 
                    className="w-6 h-6 rounded-full object-cover border border-[#162e22] flex-shrink-0" 
                  />
                  <div className="bg-[#162e22] text-[#7fa392] px-4 py-2.5 rounded-2xl text-xs flex items-center gap-2 border border-[#1a3829]">
                    <span className="w-1 h-1 rounded-full bg-emerald-400 animate-bounce delay-75" />
                    <span className="w-1 h-1 rounded-full bg-emerald-400 animate-bounce delay-150" />
                    <span className="w-1 h-1 rounded-full bg-emerald-400 animate-bounce delay-300" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* User Interaction Input Form Footer */}
            <form onSubmit={handleSendMessage} className="p-3 bg-[#112219] border-t border-[#162e22] flex gap-2 mt-auto">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about durations, modules, or bios..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#050a07] border border-[#162e22] text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors placeholder-[#7fa392]/40"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="p-2.5 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400 transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}