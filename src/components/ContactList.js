import React from 'react';
import { Search } from 'lucide-react';
import './ContactList.css';

function ContactList({ contacts, selectedChat, setSelectedChat }) {
    return (
        <div className="contact-list">
            <div className="contact-list-header">
                <h2 className="contact-title">Messages</h2>
                <div className="search-container">
                    <Search size={16} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search patients"
                        className="search-input"
                    />
                </div>
            </div>

            <div className="tabs">
                <button className="tab active">Active</button>
                <button className="tab">Inactive</button>
            </div>

            <div className="contacts-scroll">
                {contacts.map((contact, index) => (
                    <div
                        key={index}
                        onClick={() => setSelectedChat(contact.name)}
                        className={`contact-item ${selectedChat === contact.name ? 'selected' : ''}`}
                    >
                        <div className="contact-avatar">{contact.avatar}</div>
                        <div className="contact-details">
                            <div className="contact-top">
                                <h3 className="contact-name">{contact.name}</h3>
                                <span className="contact-time">{contact.time}</span>
                            </div>
                            <p className={`contact-preview ${contact.typing ? 'typing' : ''}`}>
                                {contact.preview}
                            </p>
                        </div>
                        {contact.unread && <div className="unread-dot"></div>}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ContactList;