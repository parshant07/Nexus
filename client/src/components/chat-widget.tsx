import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MessageCircle, X, Send } from 'lucide-react';

interface ChatFaq {
  id: string;
  question: string;
  answer: string;
  isActive: boolean;
  order: number;
}

interface Message {
  id: number;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello! Welcome to Nexus App Developers. How can we help you build your next innovative project?',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [sessionId] = useState(() => Math.random().toString(36).substring(2));

  // Fetch FAQs for chatbot responses
  const { data: faqs } = useQuery<ChatFaq[]>({
    queryKey: ['chat', 'faqs'],
    queryFn: async () => {
      const response = await fetch('/api/chat/faqs');
      if (!response.ok) return [];
      return response.json();
    },
  });

  // Auto-open chat after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const findFaqResponse = (userMessage: string): string | null => {
    if (!faqs) return null;
    
    const messageLower = userMessage.toLowerCase();
    
    // Find FAQ that matches user's question
    const matchingFaq = faqs.find(faq => {
      const questionLower = faq.question.toLowerCase();
      const questionWords = questionLower.split(/\s+/);
      const messageWords = messageLower.split(/\s+/);
      
      // Check if most question words appear in the message
      const matches = questionWords.filter(word => 
        messageWords.some(msgWord => msgWord.includes(word) || word.includes(msgWord))
      );
      
      return matches.length >= Math.ceil(questionWords.length * 0.6); // 60% match threshold
    });
    
    return matchingFaq?.answer || null;
  };

  const handleSendMessage = async () => {
    if (inputText.trim()) {
      const userMessage = {
        id: Date.now(),
        sender: 'user' as const,
        text: inputText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);
      const currentInput = inputText;
      setInputText('');
      
      // Save message to backend for admin tracking
      try {
        await fetch('/api/admin/chat/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId,
            message: currentInput,
            isFromUser: true
          })
        });
      } catch (error) {
        console.error('Failed to save chat message:', error);
      }
      
      // Auto-reply after 1.5 seconds
      setTimeout(() => {
        const faqResponse = findFaqResponse(currentInput);
        const botReply = {
          id: Date.now() + 1,
          sender: 'bot' as const,
          text: faqResponse || 'Thank you for your message! Our team will get back to you shortly. For immediate assistance, please fill out our contact form or email us at contact@nexusappdev.com.',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botReply]);
        
        // Save bot response
        try {
          fetch('/api/admin/chat/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sessionId,
              message: botReply.text,
              isFromUser: false,
              response: currentInput
            })
          });
        } catch (error) {
          console.error('Failed to save bot response:', error);
        }
      }, 1500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Widget Button */}
      {!isOpen && (
        <div 
          className="fixed bottom-6 right-6 z-50 cursor-pointer animate-bounce"
          onClick={() => setIsOpen(true)}
        >
          <div className="w-16 h-16 rounded-full chat-button-3d flex items-center justify-center">
            <MessageCircle className="w-8 h-8 text-white icon-3d" />
          </div>
          {/* Notification pulse */}
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
        </div>
      )}

      {/* Chat Widget Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-80 h-96 bg-nexus-surface rounded-2xl shadow-2xl border overflow-hidden neumorphism chat-float-in" style={{borderColor: 'var(--nexus-border)'}}>
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-nexus-primary to-nexus-primary-light p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-nexus-primary" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Nexus Support</h3>
                <p className="text-blue-100 text-xs">Online now</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-blue-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 space-y-3 max-h-64 overflow-y-auto bg-nexus-bg">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    message.sender === 'user' 
                      ? 'bg-nexus-primary text-white ml-4' 
                      : 'bg-white text-nexus-text mr-4 neumorphism-inset'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t" style={{borderColor: 'var(--nexus-border)'}}>
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 text-sm neumorphism-inset rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-nexus-primary/20 text-nexus-text placeholder-nexus-text-light"
              />
              <button 
                onClick={handleSendMessage}
                className="w-10 h-10 bg-nexus-surface rounded-lg flex items-center justify-center hover:opacity-80 transition-colors icon-container-3d border"
                style={{borderColor: 'var(--nexus-border)'}}
              >
                <Send className="w-5 h-5 text-nexus-primary" />
              </button>
            </div>
            
            {/* Copyright */}
            <div className="text-center mt-2">
              <p className="text-xs text-nexus-text-light">© 2025 Nexus App Developers</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}