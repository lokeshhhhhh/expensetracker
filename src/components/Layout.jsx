import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Wallet, PieChart, Settings, LogOut, Menu } from 'lucide-react';
import './Layout.css';

const Layout = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    return (
        <div className="app-container">
            {/* Sidebar */}
            <aside className={`sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo">
                        <Wallet size={28} color="var(--accent-primary)" />
                        <span>FinTrack</span>
                    </div>
                    <button className="close-menu-btn" onClick={toggleMobileMenu}>&times;</button>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </NavLink>
                    <NavLink to="/transactions" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                        <Wallet size={20} />
                        <span>Transactions</span>
                    </NavLink>
                    <NavLink to="/budget" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                        <PieChart size={20} />
                        <span>Budget & Reports</span>
                    </NavLink>
                    <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                        <Settings size={20} />
                        <span>Settings</span>
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <button className="nav-item logout-btn">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <header className="top-header">
                    <button className="menu-btn" onClick={toggleMobileMenu}>
                        <Menu size={24} />
                    </button>
                    <div className="user-profile">
                        <div className="avatar">A</div>
                        <span className="username">Alex Doe</span>
                    </div>
                </header>

                <div className="content-wrapper">
                    <Outlet />
                </div>
            </main>

            {/* Overlay for mobile */}
            {isMobileMenuOpen && <div className="overlay" onClick={toggleMobileMenu}></div>}
        </div>
    );
};

export default Layout;
