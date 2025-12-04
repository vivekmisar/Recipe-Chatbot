
import React, { useState, useRef, useEffect } from 'react';
import '../styles/ChatInterface.css';
import { getRecipeResponse } from '../utils/recipeAI';

const ChatInterface = () => {
    const [messages, setMessages] = useState([
        { id: 1, role: 'assistant', content: "Hi! I'm your Recipe Assistant. Ask me about pancakes, pasta, cookies, chicken, pizza, or salad!" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await getRecipeResponse(userMsg.content);
            const botMsg = { id: Date.now() + 1, role: 'assistant', content: response };
            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: "Sorry, I encountered an error." }]);
        } finally {
            setIsLoading(false);
        }
    };

    const formatMessage = (content) => {
        // Simple markdown formatter
        let formatted = content
            .replace(/# (.*?)(\n|$)/g, '<h1>$1</h1>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br />');

        return <div className="recipe-content" dangerouslySetInnerHTML={{ __html: formatted }} />;
    };

    return (
        <div className="chat-interface">
            <div className="chat-header">
                <h2>Recipe Bot 3000</h2>
            </div>

            <div className="chat-messages">
                {messages.map((msg) => (
                    <div key={msg.id} className={`message ${msg.role === 'user' ? 'user-message' : 'bot-message'}`}>
                        {formatMessage(msg.content)}
                    </div>
                ))}
                {isLoading && (
                    <div className="message bot-message">
                        <div className="typing-indicator">Thinking...</div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <form className="input-area" onSubmit={handleSend}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask for a recipe..."
                    disabled={isLoading}
                />
                <button type="submit" className="send-btn" disabled={isLoading}>
                    ➤
                </button>
            </form>
        </div>
    );
};

export default ChatInterface;
