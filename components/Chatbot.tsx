import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { createChat } from '../services/geminiService';
import { Message } from '../types';
import { Chat, GenerateContentResponse } from '@google/genai';
import WhatsAppIcon from './icons/WhatsAppIcon';


const Chatbot: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatRef.current) {
      chatRef.current = createChat();
      setMessages([{ sender: 'bot', text: t('chatbotWelcome') as string }]);
    }
  }, [isOpen, t]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      if (chatRef.current) {
        // Fix: According to guidelines, chat.sendMessage returns GenerateContentResponse, access text with .text
        const result: GenerateContentResponse = await chatRef.current.sendMessage({ message: input });
        const responseText = result.text;
        const botMessage: Message = { sender: 'bot', text: responseText || t('chatbotError') as string };
        setMessages(prev => [...prev, botMessage]);
      }
    } catch (error) {
      console.error("Chatbot error:", error);
      const errorMessage: Message = { sender: 'bot', text: t('chatbotError') as string };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };


  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 bg-teal-500 text-white rounded-full p-4 shadow-lg hover:bg-teal-600 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-opacity-50 z-50"
        aria-label={t('toggleChatbot') as string}
      >
        <WhatsAppIcon className="h-8 w-8" />
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-5 w-80 h-[30rem] bg-slate-800 rounded-lg shadow-xl flex flex-col z-50 ring-1 ring-white/20">
          <header className="bg-slate-700 text-white p-3 rounded-t-lg">
            <h3 className="font-semibold text-center">{t('chatbotHeader')}</h3>
          </header>
          <div className="flex-1 p-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div key={index} className={`mb-3 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`rounded-lg px-3 py-2 max-w-xs ${msg.sender === 'user' ? 'bg-teal-500 text-white' : 'bg-slate-700 text-gray-200'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
             {isLoading && (
              <div className="flex justify-start">
                  <div className="rounded-lg px-3 py-2 bg-slate-700 text-gray-400">...</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-2 border-t border-slate-700 flex">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t('typeMessage') as string}
              className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 text-white rounded-l-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              disabled={isLoading}
            />
            <button onClick={handleSend} disabled={isLoading} className="bg-teal-500 text-white px-4 py-2 rounded-r-md hover:bg-teal-600 disabled:bg-gray-500">
              {t('send')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;