import React from 'react';
import { Lock, Menu } from 'lucide-react';
import './Sidebar.css';

function Sidebar() {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <div className="logo-icon">
                        <Lock size={20} />
                    </div>
                    <span className="logo-text">SecureChat</span>
                </div>
                <button className="menu-btn">
                    <Menu size={20} />
                </button>
            </div>

            <nav className="sidebar-nav">
                <button className="nav-item">
                    <span className="nav-icon">📊</span>
                    <span>Dashboard</span>
                </button>
                <button className="nav-item">
                    <span className="nav-icon">👥</span>
                    <span>Contacts</span>
                </button>
                <button className="nav-item active">
                    <span className="nav-icon">💬</span>
                    <span>Message</span>
                </button>
                <button className="nav-item">
                    <span className="nav-icon">⚙️</span>
                    <span>Settings</span>
                </button>
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="user-avatar">👨‍⚕️</div>
                    <div className="user-info">
                        <div className="user-name">Dr. Alex</div>
                        <div className="user-role">Admin</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;