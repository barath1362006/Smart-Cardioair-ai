import React, { useState } from 'react';
import {
    Wind,
    Heart,
    Activity,
    AlertTriangle,
    TrendingUp,
    Info,
    ChevronRight
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import StatCard from '../components/StatCard';

const data = [
    { time: '06:00', aqi: 45, heartRate: 68 },
    { time: '09:00', aqi: 85, heartRate: 75 },
    { time: '12:00', aqi: 120, heartRate: 82 },
    { time: '15:00', aqi: 95, heartRate: 78 },
    { time: '18:00', aqi: 65, heartRate: 72 },
    { time: '21:00', aqi: 50, heartRate: 70 },
    { time: '00:00', aqi: 40, heartRate: 65 },
];

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('aqi');

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, Alexandr</p>
                </div>
                <div className="flex gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        System Operational
                    </span>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Air Quality (AQI)"
                    value="42"
                    unit="Good"
                    trend="down"
                    trendValue="12%"
                    icon={Wind}
                    color="bg-green-500 text-white"
                />
                <StatCard
                    title="Avg Heart Rate"
                    value="72"
                    unit="BPM"
                    trend="stable"
                    trendValue="2%"
                    icon={Heart}
                    color="bg-rose-500 text-white"
                />
                <StatCard
                    title="Blood Pressure"
                    value="120/80"
                    unit="mmHg"
                    trend="up"
                    trendValue="4%"
                    icon={Activity}
                    color="bg-blue-500 text-white"
                />
                <StatCard
                    title="Risk Score"
                    value="12"
                    unit="Low"
                    trend="down"
                    trendValue="Stable"
                    icon={Shield}
                    color="bg-purple-500 text-white"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Interactive Graph Panel */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-900">Health vs Environment</h2>
                        <div className="flex bg-gray-100 p-1 rounded-lg">
                            <button
                                onClick={() => setActiveTab('aqi')}
                                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'aqi' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                            >
                                AQI Trend
                            </button>
                            <button
                                onClick={() => setActiveTab('correlation')}
                                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'correlation' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                            >
                                Correlation
                            </button>
                        </div>
                    </div>

                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Area type="monotone" dataKey="aqi" stroke="#2DD4BF" strokeWidth={3} fillOpacity={1} fill="url(#colorAqi)" name="AQI" />
                                <Area type="monotone" dataKey="heartRate" stroke="#EF4444" strokeWidth={3} fillOpacity={1} fill="url(#colorHr)" name="Heart Rate" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI Insight Panel */}
                <div className="bg-gradient-to-br from-indigo-900 to-blue-900 p-6 rounded-2xl shadow-lg text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>

                    <div className="relative z-10 h-full flex flex-col">
                        <div className="flex items-center gap-2 text-blue-200 mb-6 font-medium">
                            <TrendingUp className="w-5 h-5" />
                            AI Risk Analysis
                        </div>

                        <div className="flex-1">
                            <h3 className="text-2xl font-bold mb-4">Moderate Risk Detected</h3>
                            <p className="text-blue-100 mb-6 leading-relaxed">
                                Based on the projected rise in PM2.5 levels this afternoon, your cardiac stress risk is elevated by <span className="font-bold text-white bg-white/20 px-1 rounded">18%</span>.
                            </p>

                            <div className="space-y-3">
                                <div className="flex items-start gap-3 p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">1</div>
                                    <p className="text-sm">Avoid outdoor activities between 1-4 PM.</p>
                                </div>
                                <div className="flex items-start gap-3 p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">2</div>
                                    <p className="text-sm">Keep windows closed and use air purifier.</p>
                                </div>
                            </div>
                        </div>

                        <button className="mt-6 w-full py-3 bg-white text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                            View Full Analysis
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Alerts Section */}
            <h2 className="text-lg font-bold text-gray-900 mt-8 mb-4">Recent Alerts</h2>
            <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-red-50 border border-red-100 rounded-xl">
                    <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                        <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-gray-900">High PM2.5 detected in your area</h4>
                        <p className="text-sm text-gray-600">Current level: 145 µg/m³. Recommended to wear a mask outdoors.</p>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">10 mins ago</span>
                </div>

                <div className="flex items-center gap-4 p-4 bg-orange-50 border border-orange-100 rounded-xl">
                    <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                        <Heart className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-gray-900">Elevated heart rate detected</h4>
                        <p className="text-sm text-gray-600">Heart rate spiked to 110 BPM during high AQI exposure.</p>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">2 hours ago</span>
                </div>
            </div>
        </div>
    );
};

// Simple Shield icon component wrapper since it might not be imported or conflict
const Shield = (props) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </svg>
);

export default Dashboard;
