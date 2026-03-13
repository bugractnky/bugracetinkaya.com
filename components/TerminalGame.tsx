import React, { useState, useRef, useEffect } from 'react';
import styles from './TerminalGame.module.css';

interface Level {
  task: string;
  story: string;
  answers: string[];
  output: string;
  hint: string;
}

const levels: Level[] = [
  {
    story: `Morpheus:
  __  __                 _             
 |  \\/  | ___  _ __ ___ | |__   ___    
 | |\/| |/ _ \\| '_ ' _ \\| '_ \\ / _ \\   
 | |  | | (_) | | | | | | |_) | (_) |  
 |_|  |_|\\___/|_| |_| |_|_.__/ \\___/   
The system is locked. List the files to locate the breach point.`,
    task: 'Level 1: List the files in the system.',
    answers: ['ls'],
    output: 'readme.txt  projects  log.txt',
    hint: 'The basic command to see files and directories.'
  },
  {
    story: `Trinity:
  _______        _ _         _         
 |__   __|      | | |       | |        
    | |_ __ ___ | | | ___   | |_ ___   
    | | '__/ _ \\| | |/ _ \\  | __/ _ \\  
    | | | | (_) | | |  __/  | || (_) | 
    |_|_|  \\___/|_|_|\\___|   \\__\\___/  
There’s a hidden message in readme.txt. It speaks to you.`,
    task: 'Level 2: Read the file readme.txt.',
    answers: ['cat readme.txt', 'less readme.txt', 'more readme.txt', 'nano readme.txt', 'vim readme.txt'],
    output: 'Welcome! Get ready to start the coding game.',
    hint: 'Use cat, less, more, nano or vim to display a file in the terminal.'
  },
  {
    story: `Agent Smith:
     ___              _     _   
    / _ \\  ___  _ __| |_  | |_ 
   | | | |/ _ \\| '__| __| | __|
   | |_| | (_) | |  | |_  | |_ 
    \\___/ \\___/|_|   \\__|  \\__|
You must reach the projects node before I reach you.`,
    task: 'Level 3: Change directory to projects.',
    answers: ['cd projects'],
    output: 'You are now in the projects directory. Contents: hack.py  data.csv',
    hint: 'The command to change directories.'
  },
  {
    story: `The Architect:
    ___         _           _           _     _     
   / _ \\ _   _| |_ ___  __| | ___  ___| |__ (_)___ 
  | | | | | | | __/ _ \\/ _\\ |/ _ \\/ __| '_ \\| / __|
  | |_| | |_| | ||  __/ (_| |  __/ (__| | | | \\__ \\
   \\__\\_\\__,_|\\__\\___|\\__,_|\\___|\\___|_| |_|_|___/
Run the code I left. Prove your presence.`,
    task: 'Level 4: Run the following Python code in the terminal: print(2**5)',
    answers: ['python -c "print(2**5)"', "python3 -c 'print(2**5)'"] ,
    output: '32',
    hint: 'How do you run Python code from the terminal?'
  },
  {
    story: `Oracle:
   ___              _      _      
  / _ \\ _ __   ___| | ___| |_ ___ 
 | | | | '_ \\ / __| |/ _ \\ __/ _ \\
 | |_| | | | | (__| |  __/ ||  __/
  \\___/|_| |_|\\___|_|\\___|\\__\\___|
Search the logs. Errors whisper truths.`,
    task: 'Level 5: Search for the word “error” in log.txt.',
    answers: ['grep error log.txt', 'cat log.txt | grep error'],
    output: '[2024-07-14 20:00] error: connection lost',
    hint: 'Use grep or cat+grep to search for a word in a file.'
  },
  {
    story: 'Morpheus: Leave a signal for the Resistance. Output your words to output.txt.',
    task: 'Level 6: Write “hello world” to output.txt.',
    answers: ['echo "hello world" > output.txt', 'nano output.txt', 'vim output.txt'],
    output: '',
    hint: 'You can use echo, nano or vim to write to a file.'
  },
  {
    story: `System Depths:
  ____        _   _       _       _       
 / ___|  ___ | |_| |_   _| | __ _| |_ ___ 
 \\___ \\ / _ \\| __| | | | |/ _  | __/ _ \\
  ___) | (_) | |_| | |_| | | (_| | ||  __/
 |____/ \\___/ \\__|_|\\__,_|_|\\__,_|\\__\\___|
Calculate the average. Unlock the next gate.`,
    task: 'Level 7: Calculate the average of the second column in data.csv (comma separated, first row is header).',
    answers: ["awk -F',' 'NR>1{sum+=$2;count++}END{print sum/count}' data.csv"],
    output: 'Average: 42.7',
    hint: 'Use awk to process CSV and calculate the average.'
  },
  {
    story: 'Trinity: Find the "timeout" traces. Every second counts.',
    task: 'Level 8: Search for the word “timeout” in all .log files in logs/ and write the results to timeout_report.txt.',
    answers: ['grep -r "timeout" logs/*.log > timeout_report.txt'],
    output: '',
    hint: 'Combine commands to search multiple files and redirect output.'
  },
  {
    story: 'Morpheus: The machines hide in CSVs. Count the lines, expose them.',
    task: 'Level 9: Write a one-liner bash script to print the line count of each .csv file in data/.',
    answers: ['for f in data/*.csv; do echo "$f: $(wc -l < $f)"; done'],
    output: 'data/file1.csv: 42\ndata/file2.csv: 17',
    hint: 'Use a loop to process multiple files.'
  },
  {
    story: 'Oracle: Extract user emails. Knowledge is power. Power is freedom.',
    task: 'Level 10: List all user email addresses in users.json.',
    answers: ["jq -r '.users[].email' users.json"],
    output: 'alice@example.com\nbob@example.com',
    hint: 'Use jq to extract values from a JSON file.'
  },
  {
    story: 'Agent Smith: Reverse the logs. Flip the narrative. Truth lies backward.',
    task: 'Level 11: Reverse the lines in story.txt and save the result to reversed_story.txt.',
    answers: ['tac story.txt > reversed_story.txt'],
    output: '',
    hint: 'Which command reverses the lines of a file?'
  },
  {
    story: 'Trinity: Python is consuming RAM. Locate top 3 processes.',
    task: 'Level 12: Find lines starting with “python” in processes.txt, sort by RAM usage (descending), and show the top 3.',
    answers: ["grep '^python' processes.txt | sort -k4 -nr | head -3"],
    output: 'python app.py 1234 512\npython script.py 2345 256\npython test.py 3456 128',
    hint: 'Combine pipes to filter and sort.'
  },
  {
    story: 'Oracle: The Matrix logs everything. Count the GET requests from 2025.',
    task: 'Level 13: Count the number of GET requests in access.log from the year 2025.',
    answers: ["grep '2025.*GET' access.log | wc -l"],
    output: '15',
    hint: 'Use grep with regex and wc -l to count matches.'
  },
  {
    story: 'Agent Smith: Backup node is overflowing. Erase files over 100MB.',
    task: 'Level 14: Find and delete files larger than 100 MB in backup/.',
    answers: ['find backup/ -type f -size +100M -exec rm {} \;'],
    output: '',
    hint: 'Combine find and rm to delete large files.'
  },
  {
    story: `Morpheus:
  __  __                 _             
 |  \\/  | ___  _ __ ___ | |__   ___    
 | |\/| |/ _ \\| '_ ' _ \\| '_ \\ / _ \\   
 | |  | | (_) | | | | | | |_) | (_) |  
 |_|  |_|\\___/|_| |_| |_|_.__/ \\___/   
Report every TODO you find in the code. They’re messages from the past.`,
    task: 'Level 15 (Expert!): Find all lines containing “TODO” in all .py files in project/, show filename and line number, and write the result to todo_report.txt.',
    answers: ['grep -rn "TODO" project/*.py > todo_report.txt'],
    output: '',
    hint: 'Use grep with -rn to show filename and line number.'
  }
];

const PROMPT = (
  <span className={styles.terminalPrompt}>
    <span className={styles.promptUser}>bugra</span>
    <span className={styles.promptAt}>@</span>
    <span className={styles.promptHost}>matrix</span>
    <span className={styles.promptColon}>:</span>
    <span className={styles.promptPath}>~</span>
    <span className={styles.promptDollar}>$</span>
  </span>
);

interface TerminalLine {
  type: 'input' | 'output' | 'task' | 'final' | 'story';
  text: string;
}

const FINAL_MESSAGE = `\n\n███████╗ █████╗ ███╗   ██╗██╗██╗     \n██╔════╝██╔══██╗████╗  ██║██║██║     \n█████╗  ███████║██╔██╗ ██║██║██║     \n██╔══╝  ██╔══██║██║╚██╗██║██║██║     \n██║     ██║  ██║██║ ╚████║██║███████╗\n╚═╝     ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝╚══════╝\n\nMISSION COMPLETE\nYou are The One.\nThe Matrix is yours.\n`;

const TerminalGame: React.FC = () => {
  const [lines, setLines] = useState<TerminalLine[]>([{ type: 'output', text: 'Welcome to the Matrix Terminal!\nType "help" for a hint.' }]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [level, setLevel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [lines]);

  useEffect(() => {
    if (level < levels.length) {
      setLines((prev) => [
        ...prev,
        { type: 'story' as const, text: levels[level].story },
        { type: 'task' as const, text: levels[level].task }
      ]);
    }
  }, [level]);

  const handleCommand = (cmd: string) => {
    // Master password ile oyunu bitir
    if (cmd.trim() === 'bugra2024!') {
      setLines((prev) => [
        ...prev,
        { type: 'input' as const, text: cmd },
        { type: 'final' as const, text: FINAL_MESSAGE },
      ]);
      setHistory((prev) => [...prev, cmd]);
      setHistoryIndex(null);
      setLevel(levels.length); // Oyunu bitmiş say
      return;
    }
    // Gizli komut: bugra451 ile oyunu bitir
    if (cmd.trim() === 'bugra451') {
      setLines((prev) => [
        ...prev,
        { type: 'input' as const, text: cmd },
        { type: 'output' as const, text: 'Access granted. Welcome, Agent.' },
        { type: 'final' as const, text: FINAL_MESSAGE },
      ]);
      setHistory((prev) => [...prev, cmd]);
      setHistoryIndex(null);
      setLevel(levels.length); // Oyunu bitmiş say
      return;
    }
    if (cmd.trim() === 'help') {
      setLines((prev) => [
        ...prev,
        { type: 'input' as const, text: cmd },
        { type: 'output' as const, text: levels[level].hint },
      ]);
      setHistory((prev) => [...prev, cmd]);
      setHistoryIndex(null);
      return;
    }
    if (level < levels.length && levels[level].answers.map(a => a.trim()).includes(cmd.trim())) {
      setLines((prev) => [
        ...prev,
        { type: 'input' as const, text: cmd },
        ...(levels[level].output ? [{ type: 'output' as const, text: levels[level].output }] : []),
        { type: 'output' as const, text: 'Access granted. Proceed, Agent.' },
      ]);
      setHistory((prev) => [...prev, cmd]);
      setHistoryIndex(null);
      if (level < levels.length - 1) {
        setTimeout(() => setLevel((l) => l + 1), 1200);
      } else {
        setTimeout(() => {
          setLines((prev) => [
            ...prev,
            { type: 'final' as const, text: FINAL_MESSAGE },
          ]);
        }, 1500);
      }
    } else {
      setLines((prev) => [
        ...prev,
        { type: 'input' as const, text: cmd },
        { type: 'output' as const, text: 'Access denied. The Matrix is watching. Try again or type help.' },
      ]);
      setHistory((prev) => [...prev, cmd]);
      setHistoryIndex(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (input.trim() !== '') {
        handleCommand(input);
        setInput('');
      }
    } else if (e.key === 'ArrowUp') {
      if (history.length > 0) {
        setHistoryIndex((prev) => {
          const newIndex = prev === null ? history.length - 1 : Math.max(0, prev - 1);
          setInput(history[newIndex]);
          return newIndex;
        });
      }
    } else if (e.key === 'ArrowDown') {
      if (history.length > 0 && historyIndex !== null) {
        const newIndex = Math.min(history.length - 1, historyIndex + 1);
        setInput(history[newIndex] || '');
        setHistoryIndex(newIndex === history.length - 1 ? null : newIndex);
      }
    }
  };

  return (
    <div className={styles.terminalContainer} onClick={() => inputRef.current?.focus()}>
      <div className={styles.terminalLines}>
        {lines.map((line, idx) => {
          if (line.type === 'input') {
            return (
              <div key={idx} className={styles.terminalLine}>
                {PROMPT} <span>{line.text}</span>
              </div>
            );
          } else if (line.type === 'story') {
            return (
              <pre key={idx} className={styles.terminalLine} style={{ color: '#00ff99', fontStyle: 'italic', fontWeight: 500, whiteSpace: 'pre-wrap', margin: 0 }}>
                {line.text}
              </pre>
            );
          } else if (line.type === 'task') {
            return (
              <div key={idx} className={styles.terminalLine} style={{ color: '#b5bd68', fontWeight: 600 }}>
                {line.text}
              </div>
            );
          } else if (line.type === 'final') {
            return (
              <pre key={idx} className={styles.terminalLine} style={{ color: '#7fffd4', fontWeight: 700, fontSize: '1.1rem', background: '#181818', padding: '16px', borderRadius: '8px', marginTop: '16px', textAlign: 'center', letterSpacing: '2px' }}>{line.text}</pre>
            );
          } else {
            return (
              <div key={idx} className={styles.terminalLine}>{line.text}</div>
            );
          }
        })}
        <div className={styles.terminalInputLine}>
          {PROMPT}
          <input
            ref={inputRef}
            className={styles.terminalInput}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            disabled={level >= levels.length}
          />
        </div>
      </div>
    </div>
  );
};

export default TerminalGame;
