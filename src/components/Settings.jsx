import React from 'react';
import { User, Bell, Shield, Smartphone, Globe, Moon } from 'lucide-react';

const SettingsSection = ({ title, children }) => (
    <div className="glass-panel p-6 mb-6">
        <h3 className="text-lg font-semibold text-slate-200 mb-4 border-b border-slate-700/50 pb-2">{title}</h3>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

const SettingsRow = ({ icon: Icon, label, action }) => (
    <div className="flex items-center justify-between py-2">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300">
                <Icon size={16} />
            </div>
            <span className="text-slate-300">{label}</span>
        </div>
        <div>
            {action}
        </div>
    </div>
);

const Toggle = () => (
    <div className="w-11 h-6 bg-slate-700 rounded-full relative cursor-pointer transition-colors hover:bg-slate-600">
        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
    </div>
);

const Settings = () => {
    return (
        <div className="max-w-4xl mx-auto pb-10">
            <header className="mb-8">
                <h1 className="text-2xl font-bold">Settings</h1>
                <p className="text-slate-400">Manage your preferences and account</p>
            </header>

            <SettingsSection title="Profile">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-2xl font-bold text-white">
                        A
                    </div>
                    <div>
                        <h4 className="font-semibold text-lg">Alex Doe</h4>
                        <p className="text-slate-400 text-sm">alex.doe@example.com</p>
                    </div>
                    <button className="ml-auto px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-md text-sm font-medium transition-colors">
                        Edit Profile
                    </button>
                </div>
            </SettingsSection>

            <SettingsSection title="Preferences">
                <SettingsRow icon={Globe} label="Currency" action={<span className="text-slate-400 text-sm">INR (₹)</span>} />
                <SettingsRow icon={Globe} label="Language" action={<span className="text-slate-400 text-sm">English</span>} />
                <SettingsRow icon={Moon} label="Dark Mode" action={<div className="w-11 h-6 bg-indigo-600 rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>} />
            </SettingsSection>

            <SettingsSection title="Notifications">
                <SettingsRow icon={Bell} label="Push Notifications" action={<Toggle />} />
                <SettingsRow icon={Bell} label="Email Digests" action={<Toggle />} />
                <SettingsRow icon={Shield} label="Budget Alerts" action={<div className="w-11 h-6 bg-indigo-600 rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>} />
            </SettingsSection>

            <SettingsSection title="Security">
                <SettingsRow icon={Shield} label="Two-Factor Authentication" action={<Toggle />} />
                <SettingsRow icon={Smartphone} label="Biometric Login" action={<Toggle />} />
            </SettingsSection>

            <div className="mt-8 flex justify-center">
                <p className="text-slate-500 text-sm">App Version 1.0.0</p>
            </div>
        </div>
    );
};

export default Settings;
