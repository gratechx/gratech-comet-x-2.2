import React, { useState, useRef, useEffect } from 'react';
import { Key, Server } from 'lucide-react';

interface TerminalLine {
  id: string;
  text: string;
  type: 'input' | 'output' | 'error';
}

const SSHTerminal: React.FC = () => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: '0', text: 'Welcome to CometX SSH Terminal', type: 'output' },
    { id: '1', text: 'Connect to your server with root access', type: 'output' },
    { id: '2', text: '', type: 'output' },
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isConnected, setIsConnected] = useState(false);
  const [host, setHost] = useState('');
  const [username, setUsername] = useState('root');
  const [showConnectionForm, setShowConnectionForm] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const addLine = (text: string, type: 'input' | 'output' | 'error') => {
    setLines(prev => [...prev, { id: Date.now().toString(), text, type }]);
  };

  const handleConnect = () => {
    if (!host) return;

    addLine(`Connecting to ${username}@${host}...`, 'output');
    
    setTimeout(() => {
      addLine(`✓ Connected to ${host}`, 'output');
      addLine(`Last login: ${new Date().toLocaleString()}`, 'output');
      addLine('', 'output');
      setIsConnected(true);
      setShowConnectionForm(false);
    }, 1000);
  };

  const executeCommand = (cmd: string) => {
    addLine(`${username}@${host}:~$ ${cmd}`, 'input');

    const trimmedCmd = cmd.trim();
    
    if (!trimmedCmd) {
      return;
    }

    if (trimmedCmd === 'clear') {
      setLines([]);
      return;
    }

    if (trimmedCmd === 'exit' || trimmedCmd === 'logout') {
      addLine('Connection closed', 'output');
      setIsConnected(false);
      setShowConnectionForm(true);
      return;
    }

    if (trimmedCmd.startsWith('cd ')) {
      addLine(`Changed directory to ${trimmedCmd.slice(3)}`, 'output');
      return;
    }

    if (trimmedCmd === 'ls' || trimmedCmd === 'ls -la') {
      addLine('drwxr-xr-x  5 root root  4096 Dec 13 19:00 .', 'output');
      addLine('drwxr-xr-x 24 root root  4096 Dec 13 18:00 ..', 'output');
      addLine('-rw-r--r--  1 root root  3106 Dec 13 19:00 .bashrc', 'output');
      addLine('drwxr-xr-x  3 root root  4096 Dec 13 19:00 .config', 'output');
      addLine('-rw-r--r--  1 root root   220 Dec 13 19:00 .profile', 'output');
      return;
    }

    if (trimmedCmd === 'pwd') {
      addLine('/root', 'output');
      return;
    }

    if (trimmedCmd === 'whoami') {
      addLine('root', 'output');
      return;
    }

    if (trimmedCmd === 'date') {
      addLine(new Date().toString(), 'output');
      return;
    }

    if (trimmedCmd === 'help') {
      addLine('Available commands:', 'output');
      addLine('  ls, pwd, cd, whoami, date, clear, exit, help', 'output');
      addLine('  Note: This is a demo terminal. Full SSH functionality coming soon.', 'output');
      return;
    }

    addLine(`${trimmedCmd}: command not found`, 'error');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (input.trim()) {
        setCommandHistory(prev => [...prev, input]);
        setHistoryIndex(-1);
        executeCommand(input);
        setInput('');
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  if (showConnectionForm) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
          <div className="flex items-center gap-3 mb-6">
            <Server className="w-6 h-6 text-laplace-500" />
            <h3 className="text-xl font-semibold">SSH Connection</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Host</label>
              <input
                type="text"
                value={host}
                onChange={(e) => setHost(e.target.value)}
                placeholder="server.example.com"
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-laplace-500"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="root"
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-laplace-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
                <Key className="w-4 h-4" />
                Private Key (optional)
              </label>
              <textarea
                placeholder="-----BEGIN OPENSSH PRIVATE KEY-----"
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-laplace-500 font-mono text-xs"
                rows={4}
              />
            </div>

            <button
              onClick={handleConnect}
              disabled={!host}
              className="w-full px-4 py-3 bg-laplace-600 hover:bg-laplace-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              Connect
            </button>

            <div className="text-xs text-gray-500 text-center">
              Demo mode: Simulated SSH terminal for testing
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-black font-mono text-sm">
      <div 
        ref={terminalRef}
        className="flex-1 overflow-y-auto p-4 text-green-400"
      >
        {lines.map(line => (
          <div
            key={line.id}
            className={`${
              line.type === 'input' ? 'text-white' :
              line.type === 'error' ? 'text-red-400' :
              'text-green-400'
            }`}
          >
            {line.text}
          </div>
        ))}
        {isConnected && (
          <div className="flex items-center">
            <span className="text-green-400">{username}@{host}:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 ml-2 bg-transparent outline-none text-white"
              autoFocus
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SSHTerminal;
