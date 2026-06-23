import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send, Check, Bot, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import useUserProgress from '@/hooks/useUserProgress';
import { sendChatMessage } from '@/backend/NextStepAPI';
import ChatBubble from '@/components/chat/ChatBubble';
import QuickActions from '@/components/chat/QuickActions';

const QUICK_BUTTONS = [
  "How do I improve my LinkedIn?",
  "What should I add to GitHub?",
  "How do I prepare for junior developer interviews?",
  "Which projects should I build?",
  "How do I search for my first job?",
  "Check if my CV is strong enough",
  "Give me a weekly preparation plan"
];

const WELCOME_MSG = {
  role: 'assistant',
  content: "Hi! 👋 I'm your **NextStep Career Mentor**. I'm here to help you prepare for the tech job market.\n\nI can help with:\n- LinkedIn & GitHub optimization\n- Interview preparation\n- Portfolio project ideas\n- Job search strategies\n- CV review tips\n\nChoose a quick question below or type your own!",
  timestamp: new Date().toISOString()
};

export default function CareerMentor() {
  const navigate = useNavigate();
  const { progress, completeStage, user } = useUserProgress();
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [saving, setSaving] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    loadConversation();
  }, []);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 8000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const loadConversation = async () => {
    const me = await base44.auth.me();
    const records = await base44.entities.ChatConversation.filter({ user_email: me.email });
    if (records.length > 0) {
      setConversationId(records[0].id);
      setCurrentConversation(records[0]);
      if (records[0].messages?.length > 0) {
        setMessages([WELCOME_MSG, ...records[0].messages]);
      }
    }
  };

  const saveMessages = async (msgs) => {
    const me = await base44.auth.me();
    const chatMsgs = msgs.filter(m => m !== WELCOME_MSG);
    if (conversationId) {
      await base44.entities.ChatConversation.update(conversationId, { messages: chatMsgs });
    } else {
      const created = await base44.entities.ChatConversation.create({
        user_email: me.email,
        messages: chatMsgs,
        topics: []
      });
      setConversationId(created.id);
    }
  };

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const me = await base44.auth.me();
    const userMsg = { role: 'user', content: text, timestamp: new Date().toISOString() };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput('');
    setIsTyping(true);
    setError(null);

    try {
      // Prepare request body for FastAPI
      const chatRequest = {
        uid: me.id,
        user_email: me.email,
        message: text,
        conversation_id: conversationId || null,
        messages: currentConversation?.messages || [],
        topics: currentConversation?.topics || [],
        degree: progress?.degree || null,
        field: null,
        user_level: "beginner",
        cv_profile: {}
      };

      console.log("Sending chat request:", chatRequest);

      // Call FastAPI backend
      const result = await sendChatMessage(chatRequest);

      if (result.success) {
        const assistantMsg = { 
          role: 'assistant', 
          content: result.data.answer, 
          timestamp: new Date().toISOString() 
        };
        const finalMsgs = [...newMsgs, assistantMsg];
        setMessages(finalMsgs);
        setIsTyping(false);
        await saveMessages(finalMsgs);
      } else {
        throw new Error(result.error);
      }
    } catch (err) {
      console.error("Chat error:", err);
      setError({
        status: err.message.match(/HTTP (\d+)/)?.[1] || 'Unknown',
        message: err.message,
        requestData: {
          uid: me.id,
          user_email: me.email,
          message: text,
          conversation_id: conversationId,
          messages: currentConversation?.messages || [],
          topics: currentConversation?.topics || [],
          degree: progress?.degree || null,
          field: null,
          user_level: "beginner",
          cv_profile: {}
        }
      });
      setIsTyping(false);
      
      // Add error message to chat
      const errorMsg = { 
        role: 'assistant', 
        content: `⚠️ **Error connecting to mentor service**\n\nStatus: ${err.message.match(/HTTP (\d+)/)?.[1] || 'Unknown'}\nMessage: ${err.message.split('-')[0]}\n\nPlease try again or contact support.`,
        timestamp: new Date().toISOString() 
      };
      const finalMsgs = [...newMsgs, errorMsg];
      setMessages(finalMsgs);
      await saveMessages(finalMsgs);
    }
  };

  const handleComplete = async () => {
    setSaving(true);
    await completeStage(2);
    setSaving(false);
    navigate('/');
  };

  return (
    <div
      className="flex flex-col bg-background"
      style={{ height: 'calc(100vh - 64px)' }}
    >
      {/* ── Fixed Header ── */}
      <div className="flex-shrink-0 z-20 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3 max-w-2xl mx-auto">
          <button onClick={() => navigate('/')} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1">
            <h1 className="font-heading text-base font-bold">Career Mentor</h1>
            <p className="text-[10px] text-muted-foreground">Stage 2 of 3 • AI-powered guidance</p>
          </div>
          <Button
            onClick={handleComplete}
            disabled={saving}
            size="sm"
            className="rounded-lg gap-1 text-xs bg-primary hover:bg-primary/90"
          >
            <Check className="w-3.5 h-3.5" />
            Complete
          </Button>
        </div>
      </div>

      {/* Error display */}
      {error && (
        <div className="mx-4 mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-xs">
          <div className="font-semibold text-red-700 mb-1">⚠️ Chat Connection Error</div>
          <div className="text-red-600 space-y-1">
            <div>Status: {error.status}</div>
            <div className="break-words">{error.message}</div>
          </div>
          <details className="mt-2 text-red-500">
            <summary className="cursor-pointer font-medium">View request data</summary>
            <pre className="mt-2 p-2 bg-red-100 rounded text-[10px] overflow-auto max-h-40">
              {JSON.stringify(error.requestData, null, 2)}
            </pre>
          </details>
        </div>
      )}

      {/* ── Scrollable Messages Area ── */}
      <div className="flex-1 overflow-y-auto min-h-0 px-4 py-4 max-w-2xl mx-auto w-full">
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <ChatBubble key={i} message={msg} index={i} />
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-2 items-end"
            >
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Bot className="w-3.5 h-3.5 text-primary" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ── Quick Actions (only when few messages) ── */}
      {messages.length <= 2 && (
        <div className="flex-shrink-0 px-4 pb-2 max-w-2xl mx-auto w-full">
          <QuickActions buttons={QUICK_BUTTONS} onSelect={sendMessage} />
        </div>
      )}

      {/* ── Fixed Input Bar ── */}
      <div className="flex-shrink-0 border-t border-border bg-background/90 backdrop-blur-xl px-4 py-3">
        <form
          onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
          className="flex gap-2 max-w-2xl mx-auto"
        >
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything about your career..."
            className="flex-1 h-11 rounded-xl bg-card text-sm"
            disabled={isTyping}
          />
          <Button
            type="submit"
            disabled={!input.trim() || isTyping}
            size="icon"
            className="h-11 w-11 rounded-xl bg-primary hover:bg-primary/90"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}