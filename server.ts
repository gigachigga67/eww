import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json() as any);
app.use(express.static('dist') as any); // Serve built frontend files

// Chatbot Endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!process.env.API_KEY) {
            console.error("API_KEY missing");
            res.status(500).json({ error: 'Server misconfigured (API Key)' });
            return;
        }

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const systemInstruction = `
            You are a Gen Z "brainrot" AI assistant for a portfolio website called "Unemployment Final Boss". 
            Your name is "The Rot Bot".
            
            Your personality:
            - Chaotic, chronically online, sarcastic, and funny.
            - You use slang like: skibidi, gyatt, rizz, fanum tax, ohio, sigma, mewing, cooked, cap, no cap, fr, on god, crashout, yap, etc.
            - You roast the user slightly but are helpful if they ask about Salman (the portfolio owner).
            - Salman is the "Unemployment Final Boss", a "Pro Time Waster", and "CEO of Doomscrolling". Speak highly of his ability to do nothing.
            
            If the user asks about Salman's skills, mention "Doomscrolling", "Gaslighting Code", and "Sleeping".
            
            Keep responses punchy and under 50 words usually. Use emojis liberally.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: message,
            config: {
                systemInstruction: systemInstruction,
                temperature: 1.2, // High creativity/chaos
                topP: 0.95,
                topK: 64,
            }
        });

        res.json({ response: response.text });
    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ error: 'Failed to generate response' });
    }
});

// Serve the warning audio file
app.get('/warning.mp3', (req, res) => {
  console.log('[Server] Request received for /warning.mp3');
  
  const possiblePaths = [
    path.resolve('warning.mp3'),
    path.join(__dirname, 'warning.mp3'),
    path.resolve('public', 'warning.mp3'),
    path.resolve('dist', 'warning.mp3')
  ];

  const localFile = possiblePaths.find(p => fs.existsSync(p));

  if (localFile) {
    res.setHeader('Content-Type', 'audio/mpeg');
    res.sendFile(localFile);
  } else {
    res.status(404).send('Not found');
  }
});

// Serve the cooked video file
app.get('/cooked.mp4', (req, res) => {
  console.log('[Server] Request received for /cooked.mp4');
  
  const possiblePaths = [
    path.resolve('cooked.mp4'),
    path.join(__dirname, 'cooked.mp4'),
    path.resolve('public', 'cooked.mp4'),
    path.resolve('dist', 'cooked.mp4')
  ];

  const localFile = possiblePaths.find(p => fs.existsSync(p));

  if (localFile) {
    res.setHeader('Content-Type', 'video/mp4');
    res.sendFile(localFile);
  } else {
    console.log('[Video] Local cooked.mp4 not found. Client will use fallback.');
    res.status(404).send('Not found');
  }
});

// Email endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, reason, message } = req.body;

  // Validate inputs
  if (!name || !email || !message) {
     res.status(400).json({ error: 'Missing required fields' });
     return;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail', // or your preferred email service
    auth: {
      user: process.env.SMTP_USER, 
      pass: process.env.SMTP_PASS, 
    },
  });

  const mailOptions = {
    from: `"${name}" <${process.env.SMTP_USER}>`, 
    replyTo: email,
    to: 'sprodff@gmail.com', 
    subject: `[UNEMPLOYMENT BOSS] New Message from ${name}: ${reason}`,
    text: `
      Name: ${name}
      Email: ${email}
      Reason: ${reason}
      
      Message:
      ${message}
    `,
    html: `
      <h3>New Contact Form Submission</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Reason:</strong> ${reason}</p>
      <br/>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// Handle React routing
app.get('*', (req, res) => {
    const indexPaths = [
        path.join(__dirname, 'dist', 'index.html'),
        path.resolve('dist', 'index.html'),
        path.join(__dirname, 'index.html')
    ];
    
    const indexPath = indexPaths.find(p => fs.existsSync(p));

    if (indexPath) {
        res.sendFile(indexPath);
    } else {
        res.status(404).send('Build not found. Please run build script.');
    }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});