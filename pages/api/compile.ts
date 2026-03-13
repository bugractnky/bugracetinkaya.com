import { NextApiRequest, NextApiResponse } from 'next';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const execAsync = promisify(exec);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { code, language } = req.body;

  if (!code || !language) {
    return res.status(400).json({ error: 'Code and language are required' });
  }

  const tempDir = '/tmp';
  const fileId = uuidv4();
  let fileName = '';
  let compileCommand = '';
  let runCommand = '';

  try {
    // Language-specific configuration
    switch (language) {
      case 'c':
        fileName = `${fileId}.c`;
        compileCommand = `gcc ${path.join(tempDir, fileName)} -o ${path.join(tempDir, fileId)}`;
        runCommand = path.join(tempDir, fileId);
        break;
      case 'cpp':
        fileName = `${fileId}.cpp`;
        compileCommand = `g++ ${path.join(tempDir, fileName)} -o ${path.join(tempDir, fileId)}`;
        runCommand = path.join(tempDir, fileId);
        break;
      case 'python':
        fileName = `${fileId}.py`;
        runCommand = `python3 ${path.join(tempDir, fileName)}`;
        break;
      case 'javascript':
        fileName = `${fileId}.js`;
        runCommand = `node ${path.join(tempDir, fileName)}`;
        break;
      case 'java':
        fileName = `${fileId}.java`;
        compileCommand = `javac ${path.join(tempDir, fileName)}`;
        runCommand = `cd ${tempDir} && java ${fileId}`;
        break;
      default:
        return res.status(400).json({ error: 'Unsupported language' });
    }

    // Write code to file
    const filePath = path.join(tempDir, fileName);
    fs.writeFileSync(filePath, code);

    let output = '';

    // Compile if needed
    if (compileCommand) {
      try {
        const { stderr } = await execAsync(compileCommand);
        if (stderr) {
          output += `Compilation warnings:\n${stderr}\n\n`;
        }
      } catch (error: any) {
        return res.status(400).json({ 
          output: `Compilation error:\n${error.stderr || error.message}` 
        });
      }
    }

    // Run the code
    try {
      const { stdout, stderr } = await execAsync(runCommand, {
        timeout: 5000, // 5 second timeout
        maxBuffer: 1024 * 1024 // 1MB buffer
      });
      
      if (stdout) output += stdout;
      if (stderr) output += stderr;
      
      if (!output.trim()) {
        output = 'Program executed successfully (no output)';
      }

    } catch (error: any) {
      if (error.code === 'TIMEOUT') {
        output += '\nError: Program execution timed out (5 seconds)';
      } else {
        output += `\nRuntime error:\n${error.stderr || error.message}`;
      }
    }

    // Cleanup
    try {
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      const executablePath = path.join(tempDir, fileId);
      if (fs.existsSync(executablePath)) fs.unlinkSync(executablePath);
      if (language === 'java') {
        const classFile = path.join(tempDir, `${fileId}.class`);
        if (fs.existsSync(classFile)) fs.unlinkSync(classFile);
      }
    } catch (cleanupError) {
      console.error('Cleanup error:', cleanupError);
    }

    res.status(200).json({ output });

  } catch (error: any) {
    console.error('Compilation error:', error);
    res.status(500).json({ 
      output: `Server error: ${error.message}` 
    });
  }
}
