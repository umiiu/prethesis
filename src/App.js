import React, { useState } from 'react';
import './App.css';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Sidebar from './components/Sidebar';
import ContactList from './components/ContactList';
import ChatArea from './components/ChatArea';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [user, setUser] = useState(null);
  const [selectedChat, setSelectedChat] = useState('Brooklyn Simmons');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Brooklyn Simmons', text: 'Hi Dr. Alex, thank you for the reminder! I\'ll be there at 8:30am. Let me know if I need to bring anything specific.', time: '05:00 PM', isOwn: false },
    { id: 2, sender: 'Brooklyn Simmons', text: 'I wanted to let you know that we\'ve received your lab results. Everything looks good, but I\'d like to discuss a few preventive measures during our next appointment.', time: '05:00 PM', isOwn: false },
    { id: 3, sender: 'You', text: 'Hi Brooklyn Simmons, I wanted to let you know that we\'ve received your lab results. Everything looks good, but I\'d like to discuss a few preventive measures during our next appointment.', time: '05:02 PM', isOwn: true },
    { id: 4, sender: 'Brooklyn Simmons', text: 'Thank you, Dr. Alex! I appreciate the update. Can I schedule a time to discuss it?', time: '05:30 PM', isOwn: false }
  ]);

  const contacts = [
    { name: 'Courtney Henry', preview: 'What time do you close?', time: 'Just now', unread: true, avatar: '👩‍💼' },
    { name: 'Kristin Watson', preview: 'thank you for the reminder!', time: '1 min ago', unread: true, avatar: '👨‍💼' },
    { name: 'Ronald Richards', preview: 'I wanted to let you know that..', time: '2 min ago', unread: true, avatar: '👨' },
    { name: 'Brooklyn Simmons', preview: 'typing...', time: '3 min ago', unread: false, avatar: '👤', typing: true },
    { name: 'Robert Fox', preview: 'I wanted to let you know that..', time: 'Yesterday', unread: false, avatar: '👨‍🦰' },
    { name: 'Floyd Miles', preview: 'Of course! I\'ll set up a follow...', time: 'Mon', unread: false, avatar: '👨‍🦱' },
    { name: 'Cameron Williamson', preview: 'Yes, please avoid specific instr...', time: 'Sat', unread: false, avatar: '👨‍🦲' },
    { name: 'Kathryn Murphy', preview: 'What time do you close?', time: 'Thu', unread: false, avatar: '👩' },
    { name: 'Darrell Steward', preview: 'Thank you for letting me know.', time: 'Fri', unread: false, avatar: '👨‍💻' },
    { name: 'Jenny Wilson', preview: 'Of course! I\'ll set up a follow...', time: '23 Oct', unread: false, avatar: '👩‍🦱' }
  ];

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleSignUp = (userData) => {
    // In real app, you would call API to create account
    // For now, just log them in
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleSendMessage = (messageText) => {
    const newMessage = {
      id: messages.length + 1,
      sender: 'You',
      text: messageText,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      isOwn: true
    };
    setMessages([...messages, newMessage]);
  };

  // Show Sign Up screen
  if (!isLoggedIn && showSignUp) {
    return <SignUp onSignUp={handleSignUp} onSwitchToLogin={() => setShowSignUp(false)} />;
  }

  // Show Login screen
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} onSwitchToSignUp={() => setShowSignUp(true)} />;
  }

  // Show main app after login
  return (
    <div className="app-container">
      <Sidebar />
      <ContactList
        contacts={contacts}
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
      />
      <ChatArea
        selectedChat={selectedChat}
        messages={messages}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}

export default App;