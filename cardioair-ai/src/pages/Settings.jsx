import React from 'react';
import { User, Bell, Shield, Smartphone, Moon, Globe } from 'lucide-react';

const Settings = () => {
    const sections = [
        {
            title: 'Account',
            items: [
                { icon: User, label: 'Profile Information', desc: 'Update your name, email and profile photo' },
                { icon: Shield, label: 'Security', desc: 'Password, 2FA and login history' }
            ]
        },
        {
            title: 'Preferences',
            items: [
                { icon: Bell, label: 'Notifications', desc: 'Configure email and push alerts' },
                { icon: Moon, label: 'Appearance', desc: 'Theme settings (Light/Dark mode)' },
                { icon: Globe, label: 'Language & Region', desc: 'System language and time zone' }
            ]
        },
        {
            title: 'Devices',
            items: [
                { icon: Smartphone, label: 'Connected Devices', desc: 'Manage wearables and sensors' }
            ]
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-500">Manage your account and application preferences</p>
            </div>

            <div className="space-y-6">
                {sections.map((section) => (
                    <div key={section.title}>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">{section.title}</h3>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-100">
                            {section.items.map((item) => (
                                <button key={item.label} className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors first:rounded-t-2xl last:rounded-b-2xl">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <div className="text-left">
                                            <h4 className="font-medium text-gray-900">{item.label}</h4>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                    <div className="text-gray-400">Edit</div>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Settings;
