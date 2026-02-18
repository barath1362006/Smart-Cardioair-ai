import React from 'react';
import { AlertTriangle, Bell, CheckCircle, Info, X } from 'lucide-react';

const alerts = [
    { id: 1, type: 'critical', title: 'High PM2.5 Alert', message: 'PM2.5 levels exceeding 150 µg/m³ in your area.', time: '10 mins ago' },
    { id: 2, type: 'warning', title: 'Elevated Heart Rate', message: 'Heart rate sustained above 100 BPM while resting.', time: '2 hours ago' },
    { id: 3, type: 'info', title: 'Daily Report Ready', message: 'Your daily health data analysis is ready to view.', time: '5 hours ago' },
    { id: 4, type: 'success', title: 'Goal Achieved', message: 'You maintained optimal HRV for 4 consecutive hours.', time: 'Yesterday' },
];

const Alerts = () => {
    const getIcon = (type) => {
        switch (type) {
            case 'critical': return <AlertTriangle className="w-6 h-6 text-red-500" />;
            case 'warning': return <Bell className="w-6 h-6 text-orange-500" />;
            case 'success': return <CheckCircle className="w-6 h-6 text-green-500" />;
            default: return <Info className="w-6 h-6 text-blue-500" />;
        }
    };

    const getBg = (type) => {
        switch (type) {
            case 'critical': return 'bg-red-50 border-red-100';
            case 'warning': return 'bg-orange-50 border-orange-100';
            case 'success': return 'bg-green-50 border-green-100';
            default: return 'bg-blue-50 border-blue-100';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Alerts & Notifications</h1>
                    <p className="text-gray-500">Stay updated on your health and environment</p>
                </div>
                <button className="text-sm text-primary font-medium hover:underline">Mark all as read</button>
            </div>

            <div className="space-y-4">
                {alerts.map((alert) => (
                    <div key={alert.id} className={`p-4 rounded-xl border flex items-start gap-4 ${getBg(alert.type)}`}>
                        <div className="p-2 bg-white rounded-lg shadow-sm shrink-0">
                            {getIcon(alert.type)}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-gray-900">{alert.title}</h3>
                                <button className="text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                            <p className="text-xs text-gray-400 mt-2 font-medium">{alert.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Alerts;
