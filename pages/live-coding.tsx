import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Play, Square, Download, Copy, Terminal, FileText } from 'lucide-react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { Container } from '../components/ui/Container'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

interface CodeSnippet {
  id: string;
  content: string;
  language: string;
  timestamp: number;
}

export default function LiveCodingPage() {
  const router = useRouter();
  const [code, setCode] = useState(`#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('c');
  const [codeHistory, setCodeHistory] = useState<CodeSnippet[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Client-side'da başlat
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Terminal scroll
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [output]);

  // C compiler API
  const compileAndRun = async () => {
    if (!code.trim()) return;
    
    setIsRunning(true);
    setOutput('Compiling...\n');
    
    try {
      const response = await fetch('/api/compile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: code,
          language: selectedLanguage
        }),
      });

      if (!response.ok) {
        throw new Error('Compilation failed');
      }

      const data = await response.json();
      setOutput(data.output || 'No output');
      
      // Code history'a ekle
      const newSnippet: CodeSnippet = {
        id: Date.now().toString(),
        content: code,
        language: selectedLanguage,
        timestamp: Date.now()
      };
      setCodeHistory(prev => [newSnippet, ...prev.slice(0, 9)]);
      
    } catch (error) {
      console.error('Compilation error:', error);
      setOutput('Error: Compilation failed. Please check your code.');
    } finally {
      setIsRunning(false);
    }
  };

  const clearOutput = () => {
    setOutput('');
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
  };

  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${selectedLanguage}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadFromHistory = (snippet: CodeSnippet) => {
    setCode(snippet.content);
    setSelectedLanguage(snippet.language);
    setShowHistory(false);
  };

  const codeTemplates = {
    c: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    cpp: `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}`,
    python: `print("Hello, World!")`,
    javascript: `console.log("Hello, World!");`,
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`
  };

  const loadTemplate = () => {
    setCode(codeTemplates[selectedLanguage as keyof typeof codeTemplates] || '');
  };

  return (
    <>
      <Head>
        <title>Live Coding - Buğra Çetinkaya</title>
        <meta name="description" content="Gerçek zamanlı kod yazın ve çalıştırın. C, C++, Python, JavaScript ve Java destekli online compiler." />
      </Head>

      <Container className="py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">Live Coding</h1>
            <p className="mt-2 text-white/60">Write, compile, and run code in the browser (C/C++/Python/JS/Java).</p>
          </div>
          <Button variant="secondary" onClick={() => router.push('/')}>
            Back to home
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[calc(100vh-220px)]">
          {/* Code Editor */}
          <Card className="overflow-hidden flex flex-col">
              {/* Editor Header */}
              <div className="bg-black/20 px-4 py-3 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center space-x-4">
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="bg-white/[0.04] text-white border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-white/20"
                  >
                    <option value="c">C</option>
                    <option value="cpp">C++</option>
                    <option value="python">Python</option>
                    <option value="javascript">JavaScript</option>
                    <option value="java">Java</option>
                  </select>
                  <button
                    onClick={loadTemplate}
                    className="text-white/70 hover:text-white text-sm px-3 py-2 rounded-xl hover:bg-white/10 transition-colors border border-transparent"
                  >
                    Template
                  </button>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="text-white/70 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
                    title="Code History"
                  >
                    <FileText className="w-4 h-4" />
                  </button>
                  <button
                    onClick={copyCode}
                    className="text-white/70 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
                    title="Copy Code"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={downloadCode}
                    className="text-white/70 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
                    title="Download Code"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Code Editor */}
              <div className="flex-1 p-4">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-full bg-black/30 text-white font-mono text-sm p-4 rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20 resize-none"
                  placeholder="Kodunuzu buraya yazın..."
                  spellCheck={false}
                />
              </div>

              {/* Editor Footer */}
              <div className="bg-black/20 px-4 py-3 flex items-center justify-between border-t border-white/10">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={compileAndRun}
                    disabled={isRunning || !code.trim()}
                    className="bg-white text-black hover:bg-white/90 disabled:bg-white/30 disabled:cursor-not-allowed px-4 py-2 rounded-xl transition-colors font-semibold flex items-center space-x-2"
                  >
                    {isRunning ? (
                      <>
                        <Square className="w-4 h-4" />
                        <span>Running...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>Run</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={clearOutput}
                    className="bg-white/10 hover:bg-white/15 text-white px-4 py-2 rounded-xl transition-colors font-semibold border border-white/10"
                  >
                    Clear
                  </button>
                </div>
                <div className="text-white/50 text-sm">
                  {code.split('\n').length} lines
                </div>
              </div>
          </Card>

          {/* Output Terminal */}
          <Card className="overflow-hidden flex flex-col">
              {/* Terminal Header */}
              <div className="bg-black/20 px-4 py-3 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-green-400" />
                  <span className="text-white font-semibold">Output</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              </div>

              {/* Terminal Content */}
              <div 
                ref={terminalRef}
                className="flex-1 p-4 bg-black/60 text-green-300 font-mono text-sm overflow-y-auto"
                style={{ minHeight: '200px' }}
              >
                {output ? (
                  <pre className="whitespace-pre-wrap">{output}</pre>
                ) : (
                  <div className="text-white/40">
                    <p>Output will appear here...</p>
                    <p className="mt-2 text-xs">Write your code and click "Run" to see the result.</p>
                  </div>
                )}
              </div>
          </Card>

          {/* Code History Modal */}
          <AnimatePresence>
            {showHistory && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setShowHistory(false)}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.8, opacity: 0, y: 20 }}
                  className="w-full max-w-4xl h-[80vh] bg-black/80 border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="bg-black/30 px-4 py-3 flex items-center justify-between border-b border-white/10">
                    <h3 className="text-white font-semibold">Code History</h3>
                    <button
                      onClick={() => setShowHistory(false)}
                      className="text-white/60 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4">
                    {codeHistory.length === 0 ? (
                      <p className="text-white/60 text-center py-8">No code history yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {codeHistory.map((snippet) => (
                          <div
                            key={snippet.id}
                            className="bg-white/[0.04] p-4 rounded-2xl border border-white/10 hover:border-white/20 transition-colors cursor-pointer"
                            onClick={() => loadFromHistory(snippet)}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-white font-semibold text-sm uppercase">
                                {snippet.language}
                              </span>
                              <span className="text-white/50 text-xs">
                                {isClient ? new Date(snippet.timestamp).toLocaleString() : ''}
                              </span>
                            </div>
                            <pre className="text-white/70 text-xs overflow-hidden">
                              {snippet.content.substring(0, 100)}
                              {snippet.content.length > 100 ? '...' : ''}
                            </pre>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </>
  );
}
