import React, { useState } from 'react';
import { Send, MoreVertical, Paperclip, Smile, Image } from 'lucide-react';
import './ChatArea.css';

function ChatArea({ selectedChat, messages, onSendMessage }) {
    const [messageInput, setMessageInput] = useState('');

    const handleSend = () => {
        if (messageInput.trim()) {
            onSendMessage(messageInput);
            setMessageInput('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-area">
            <div className="chat-header">
                <div className="chat-user-info">
                    <div className="chat-avatar">👤</div>
                    <div>
                        <h3 className="chat-username">{selectedChat}</h3>
                        <div className="chat-status">
                            <span className="last-visit">Last visit Sep 16, 2024</span>
                            <span className="visit-badge">Visit 2</span>
                        </div>
                    </div>
                </div>
                <button className="more-button">
                    <MoreVertical size={20} />
                </button>
            </div>

            <div className="messages-area">
                <div className="date-badge">
                    <span>Today, Nov 16</span>
                </div>

                {messages.map((message) => (
                    <div key={message.id} className={`message-row ${message.isOwn ? 'own' : 'other'}`}>
                        <div className="message-content">
                            {!message.isOwn && <div className="msg-avatar">👤</div>}
                            <div>
                                <div className={`message-bubble ${message.isOwn ? 'own' : 'other'}`}>
                                    <p>{message.text}</p>
                                </div>
                                <div className={`message-info ${message.isOwn ? 'own' : 'other'}`}>
                                    <span className="msg-time">{message.time}</span>
                                    {message.isOwn && <span className="msg-sender">You</span>}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="new-msg-divider">
                    <span>New Message</span>
                </div>
            </div>

            <div className="input-area">
                <div className="input-wrapper">
                    <textarea
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type a message..."
                        className="message-textarea"
                        rows="1"
                    />
                    <div className="input-buttons">
                        <button className="input-btn">
                            <Smile size={16} />
                        </button>
                        <button className="input-btn">
                            <Paperclip size={16} />
                        </button>
                        <button className="input-btn">
                            <Image size={16} />
                        </button>
                    </div>
                </div>
                <button onClick={handleSend} className="send-button">
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
}

export default ChatArea;