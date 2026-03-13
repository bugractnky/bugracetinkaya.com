import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, Send } from 'lucide-react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import { Container } from '../components/ui/Container'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { cn } from '../components/ui/cn'

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
  isTyping?: boolean;
}

export default function AIChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Client-side'da mesajları yükle
  useEffect(() => {
    setIsClient(true);
    setMessages([
      {
        id: '1',
        text: "Merhaba! Ben Buğra hakkında bilgi verebilirim. Size nasıl yardımcı olabilirim? 😊",
        sender: 'bot',
        timestamp: Date.now()
      }
    ]);
  }, []);

  const scrollToBottom = () => {
    setTimeout(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'end'
        });
      }
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Gerçek AI ile konuşma
  const generateBotResponse = async (userMessage: string): Promise<string> => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          conversationHistory: messages.slice(0, -1) // Son mesaj hariç
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      return data.response || 'Üzgünüm, şu anda yanıt veremiyorum.';
    } catch (error) {
      console.error('AI API Error:', error);
      
      // Fallback yanıtlar
      const fallbackResponses = [
        "Şu anda AI servisimde bir sorun var, ama size yardımcı olmaya çalışayım! 😊",
        "Teknik bir sorun yaşıyorum, ama Buğra hakkında sorularınızı yanıtlayabilirim! 🤖",
        "AI servisim geçici olarak kullanılamıyor, ama size yardımcı olmaya devam edeyim! 💡",
        "Merhaba! Ben Buğra'nın dijital asistanıyım. Onun hakkında ne öğrenmek istiyorsunuz? 🚀",
        "Buğra'nın projeleri ve deneyimleri hakkında sorularınızı yanıtlayabilirim! 💻"
      ];
      
      return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsTyping(true);

    try {
      // Gerçek AI yanıtı al
      const aiResponse = await generateBotResponse(currentInput);
      
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'bot',
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Fallback yanıt
      const fallbackResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Üzgünüm, şu anda yanıt veremiyorum. Lütfen daha sonra tekrar deneyin. 😊",
        sender: 'bot',
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, fallbackResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      <Head>
        <title>Hakkımda Sohbet - Buğra Çetinkaya</title>
        <meta name="description" content="Buğra hakkında sorular sorun. Projeler, deneyimler, teknolojiler ve daha fazlası hakkında bilgi alın." />
      </Head>

      <Container className="py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">AI Chat</h1>
            <p className="mt-2 text-white/60">Ask questions about Buğra — projects, experience, tech, and more.</p>
          </div>
          <Button variant="secondary" onClick={() => router.push('/')}>
            Back to home
          </Button>
        </div>

        <Card className="mt-6 overflow-hidden">
          <div className="flex flex-col h-[calc(100vh-220px)] min-h-[520px]">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start space-x-3 max-w-[70%] ${
                      message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}>
                      <div className={cn(
                        'w-10 h-10 rounded-2xl flex items-center justify-center border border-white/10',
                        message.sender === 'user' ? 'bg-white text-black' : 'bg-white/10 text-white'
                      )}>
                        {message.sender === 'user' ? (
                          <User className="w-5 h-5" />
                        ) : (
                          <Bot className="w-5 h-5" />
                        )}
                      </div>
                      <div className={cn(
                        'px-4 py-3 rounded-2xl border border-white/10',
                        message.sender === 'user' ? 'bg-white text-black' : 'bg-white/[0.04] text-white'
                      )}>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                        <p className={cn('text-xs mt-2', message.sender === 'user' ? 'text-black/60' : 'text-white/50')}>
                          {isClient ? new Date(message.timestamp).toLocaleTimeString() : ''}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-2xl bg-white/10 text-white flex items-center justify-center border border-white/10">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div className="bg-white/[0.04] border border-white/10 px-4 py-3 rounded-2xl">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-white/10 p-6 bg-black/20">
              <div className="flex items-center space-x-4 mb-4">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Buğra hakkında soru sorun..."
                  className="flex-1 bg-white/[0.04] text-white px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 text-base"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="bg-white text-black hover:bg-white/90 disabled:bg-white/30 disabled:cursor-not-allowed px-6 py-3 rounded-xl transition-colors font-semibold"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  'Sen kimsin? Kendini tanıt',
                  'Hangi projeleri yaptın?',
                  'Mainframe deneyimin nasıl?',
                  'Hangi teknolojileri biliyorsun?',
                  'Blog yazıların neler?',
                  'Kod örneği ver',
                  'Gelecek planların neler?',
                  'Eğitim geçmişin nasıl?',
                  'Hangi şirketlerde çalıştın?',
                  'En sevdiğin proje hangisi?',
                  'Hangi dilleri konuşuyorsun?',
                  'Hobilerin neler?',
                  'Neden yazılım seçtin?',
                  'En zor projen neydi?',
                  'Hangi konferanslara katıldın?',
                  'Sertifikaların var mı?',
                  'Açık kaynak projelerin var mı?',
                  'Hangi framework\'leri kullanıyorsun?',
                  'Veritabanı deneyimin nasıl?',
                  'Cloud teknolojileri biliyor musun?',
                  'AI/ML deneyimin var mı?',
                  'Mobile development yapıyor musun?',
                  'DevOps araçları kullanıyor musun?',
                  'Hangi IDE\'leri tercih ediyorsun?',
                  'Git workflow\'un nasıl?',
                  'Code review sürecin nasıl?',
                  'Testing stratejin nedir?',
                  'Performance optimization yapıyor musun?',
                  'Security konularında deneyimin var mı?',
                  'Mentorluk yapıyor musun?'
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setInputText(suggestion);
                      handleSendMessage();
                    }}
                    className="text-sm bg-white/[0.04] hover:bg-white/[0.07] text-white/70 hover:text-white px-3 py-2 rounded-xl transition-colors border border-white/10"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </>
  );
}
