import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, Settings, Users, Code, Terminal } from 'lucide-react';

interface LiveCodingStreamProps {
  isVisible: boolean;
  onClose: () => void;
}

interface CodeChange {
  id: string;
  timestamp: number;
  type: 'insert' | 'delete' | 'replace';
  content: string;
  line: number;
  column: number;
}

export default function LiveCodingStream({ isVisible, onClose }: LiveCodingStreamProps) {
  const [isStreaming, setIsStreaming] = useState(false);
  const [viewers, setViewers] = useState(0);
  const [currentCode, setCurrentCode] = useState(`// Welcome to Live Coding Stream!
// I'm Buğra Çetinkaya, and I'll be coding live today.

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Let's optimize this with memoization
const memo = {};
function fibonacciMemo(n) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibonacciMemo(n - 1) + fibonacciMemo(n - 2);
  return memo[n];
}

console.log(fibonacciMemo(10)); // Much faster!`);
  
  const [cursorPosition, setCursorPosition] = useState({ line: 0, column: 0 });
  const [isTyping, setIsTyping] = useState(false);
  const [codeChanges, setCodeChanges] = useState<CodeChange[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [streamTitle, setStreamTitle] = useState('Building a Fibonacci Calculator');
  
  const codeEditorRef = useRef<HTMLTextAreaElement>(null);
  const streamIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Simulate live coding
  useEffect(() => {
    if (isStreaming) {
      // Simulate viewers joining
      const viewerInterval = setInterval(() => {
        setViewers(prev => prev + Math.floor(Math.random() * 3));
      }, 2000);

      // Simulate typing animation
      streamIntervalRef.current = setInterval(() => {
        simulateTyping();
      }, 200);

      return () => {
        clearInterval(viewerInterval);
        if (streamIntervalRef.current) {
          clearInterval(streamIntervalRef.current);
        }
      };
    }
  }, [isStreaming]);

  const simulateTyping = () => {
    const codeSnippets = [
      `\n// Adding error handling...`,
      `\nfunction fibonacciSafe(n) {`,
      `\n  if (typeof n !== 'number' || n < 0) {`,
      `\n    throw new Error('Invalid input');`,
      `\n  }`,
      `\n  return fibonacciMemo(n);`,
      `\n}`,
      `\n\n// Testing our function`,
      `\nconsole.log('Testing fibonacciSafe:');`,
      `\nfor (let i = 0; i <= 10; i++) {`,
      `\n  console.log(\`fibonacciSafe(\${i}) = \${fibonacciSafe(i)}\`);`,
      `\n}`,
      `\n\n// Performance comparison`,
      `\nconsole.time('fibonacci');`,
      `\nconsole.log(fibonacci(30));`,
      `\nconsole.timeEnd('fibonacci');`,
      `\n\nconsole.time('fibonacciMemo');`,
      `\nconsole.log(fibonacciMemo(30));`,
      `\nconsole.timeEnd('fibonacciMemo');`,
      `\n\n// Let's add some comments`,
      `\n// This is much more efficient!`,
      `\n// Time complexity: O(n) vs O(2^n)`,
      `\n\n// Adding input validation`,
      `\nfunction validateInput(n) {`,
      `\n  return typeof n === 'number' && n >= 0 && Number.isInteger(n);`,
      `\n}`,
      `\n\n// Updated safe function`,
      `\nfunction fibonacciSafeV2(n) {`,
      `\n  if (!validateInput(n)) {`,
      `\n    throw new Error('Input must be a non-negative integer');`,
      `\n  }`,
      `\n  return fibonacciMemo(n);`,
      `\n}`
    ];

    if (Math.random() < 0.5) { // 50% chance to add new code
      const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      setCurrentCode(prev => {
        const newCode = prev + snippet;
        return newCode;
      });
      
      // Add to code changes
      const change: CodeChange = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        type: 'insert',
        content: snippet,
        line: currentCode.split('\n').length,
        column: 0
      };
      setCodeChanges(prev => [...prev.slice(-9), change]); // Keep last 10 changes
    }
  };

  const startStream = () => {
    setIsStreaming(true);
    setViewers(Math.floor(Math.random() * 50) + 10);
  };

  const stopStream = () => {
    setIsStreaming(false);
    setViewers(0);
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
    }
  };

  const languages = [
    { value: 'javascript', label: 'JavaScript', icon: '🟨' },
    { value: 'python', label: 'Python', icon: '🐍' },
    { value: 'typescript', label: 'TypeScript', icon: '🔷' },
    { value: 'java', label: 'Java', icon: '☕' },
    { value: 'cpp', label: 'C++', icon: '⚡' }
  ];

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="w-full max-w-6xl h-[90vh] bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isStreaming ? 'bg-red-400 animate-pulse' : 'bg-gray-400'}`}></div>
                <span className="text-white font-semibold">
                  {isStreaming ? 'LIVE' : 'OFFLINE'}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-white">
                <Users className="w-4 h-4" />
                <span>{viewers} viewers</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={onClose}
                className="text-white hover:text-red-200 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="flex h-full">
            {/* Main Content */}
            <div className="flex-1 flex flex-col">
              {/* Stream Info */}
              <div className="bg-gray-800 px-6 py-3 border-b border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-white text-lg font-semibold">{streamTitle}</h2>
                    <p className="text-gray-400 text-sm">Live coding session with Buğra Çetinkaya</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="bg-gray-700 text-white px-3 py-1 rounded border border-gray-600"
                    >
                      {languages.map(lang => (
                        <option key={lang.value} value={lang.value}>
                          {lang.icon} {lang.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Code Editor */}
              <div className="flex-1 bg-gray-900 p-6">
                <div className="bg-black rounded-lg border border-gray-700 h-full overflow-hidden">
                  <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center space-x-2">
                    <Code className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300 text-sm">main.{selectedLanguage}</span>
                    <div className="flex space-x-1 ml-auto">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                  <div className="p-4 h-full overflow-auto">
                    <pre className="text-green-400 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                      {currentCode}
                      {isStreaming && (
                        <span className="animate-pulse text-green-300">|</span>
                      )}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="bg-gray-800 px-6 py-4 border-t border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={isStreaming ? stopStream : startStream}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                        isStreaming
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'bg-green-600 hover:bg-green-700 text-white'
                      }`}
                    >
                      {isStreaming ? (
                        <>
                          <Square className="w-4 h-4" />
                          <span>Stop Stream</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Start Stream</span>
                        </>
                      )}
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all">
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </button>
                  </div>
                  <div className="text-gray-400 text-sm">
                    Last updated: {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
              {/* Chat */}
              <div className="flex-1 p-4">
                <h3 className="text-white font-semibold mb-4 flex items-center">
                  <Terminal className="w-4 h-4 mr-2" />
                  Live Chat
                </h3>
                <div className="space-y-3 h-64 overflow-y-auto">
                  <div className="bg-gray-700 p-3 rounded-lg">
                    <div className="text-blue-400 text-sm font-semibold">DevFan123</div>
                    <div className="text-gray-300 text-sm">Great explanation of memoization! 👏</div>
                  </div>
                  <div className="bg-gray-700 p-3 rounded-lg">
                    <div className="text-green-400 text-sm font-semibold">CodeNewbie</div>
                    <div className="text-gray-300 text-sm">Can you show us the time complexity difference?</div>
                  </div>
                  <div className="bg-gray-700 p-3 rounded-lg">
                    <div className="text-purple-400 text-sm font-semibold">AlgoMaster</div>
                    <div className="text-gray-300 text-sm">O(n) vs O(2^n) - huge difference!</div>
                  </div>
                </div>
              </div>

              {/* Code Changes */}
              <div className="border-t border-gray-700 p-4">
                <h3 className="text-white font-semibold mb-4">Recent Changes</h3>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {codeChanges.slice(-5).map((change) => (
                    <div key={change.id} className="bg-gray-700 p-2 rounded text-xs">
                      <div className="text-green-400">+ Line {change.line}</div>
                      <div className="text-gray-400 truncate">{change.content}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
