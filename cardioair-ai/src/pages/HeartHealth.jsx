import React, { useState } from 'react';
import { Heart, Activity, Watch, Smartphone, RefreshCw } from 'lucide-react';
import StatCard from '../components/StatCard';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';

const dailyData = [
    { time: '00:00', hr: 62, sys: 115, dia: 75 },
    { time: '04:00', hr: 58, sys: 112, dia: 72 },
    { time: '08:00', hr: 75, sys: 122, dia: 80 },
    { time: '12:00', hr: 82, sys: 128, dia: 82 },
    { time: '16:00', hr: 78, sys: 125, dia: 78 },
    { time: '20:00', hr: 70, sys: 118, dia: 76 },
    { time: '23:59', hr: 65, sys: 116, dia: 74 },
];

const weeklyData = [
    { day: 'Mon', hr: 72, risk: 10 },
    { day: 'Tue', hr: 70, risk: 12 },
    { day: 'Wed', hr: 75, risk: 15 },
    { day: 'Thu', hr: 71, risk: 11 },
    { day: 'Fri', hr: 68, risk: 9 },
    { day: 'Sat', hr: 74, risk: 14 },
    { day: 'Sun', hr: 73, risk: 13 },
];

const HeartHealth = () => {
    const [timeRange, setTimeRange] = useState('daily');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">My Heart Health</h1>
                    <p className="text-gray-500">Real-time vitals and historical trends</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm text-sm">
                        <Watch className="w-4 h-4 text-blue-500" />
                        <span className="font-medium text-gray-700">Apple Watch Series 8</span>
                        <span className="w-2 h-2 bg-green-500 rounded-full ml-1"></span>
                    </div>
                    <button className="p-2 text-gray-500 hover:text-primary transition-colors">
                        <RefreshCw className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Vitals Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Heart Rate"
                    value="72"
                    unit="BPM"
                    trend="stable"
                    trendValue="Avg"
                    icon={Heart}
                    color="bg-rose-500 text-white"
                />
                <StatCard
                    title="Blood Pressure"
                    value="120/80"
                    unit="mmHg"
                    trend="up"
                    trendValue="2%"
                    icon={Activity}
                    color="bg-blue-500 text-white"
                />
                <StatCard
                    title="SpO2"
                    value="98"
                    unit="%"
                    trend="stable"
                    trendValue="98-99%"
                    icon={Activity}
                    color="bg-teal-500 text-white"
                />
            </div>

            {/* Main Chart Section */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-gray-900">Heart Rate & Blood Pressure Trend</h2>
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        {['daily', 'weekly', 'monthly'].map((range) => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all capitalized ${timeRange === range ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                            >
                                {range.charAt(0).toUpperCase() + range.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={timeRange === 'daily' ? dailyData : weeklyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey={timeRange === 'daily' ? "time" : "day"} axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
                            <Tooltip contentStyle={{ borderRadius: '8px' }} />
                            <Legend />
                            <Line type="monotone" dataKey="hr" stroke="#EF4444" strokeWidth={2} dot={false} name="Heart Rate" />
                            {timeRange === 'daily' && (
                                <>
                                    <Line type="monotone" dataKey="sys" stroke="#3B82F6" strokeWidth={2} dot={false} name="Systolic BP" />
                                    <Line type="monotone" dataKey="dia" stroke="#60A5FA" strokeWidth={2} dot={false} name="Diastolic BP" />
                                </>
                            )}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* AI Health Score Timeline (Simplified as a chart for now) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-4">AI Health Score History</h3>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={weeklyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} domain={[0, 20]} />
                                <Tooltip contentStyle={{ borderRadius: '8px' }} />
                                <Line type="step" dataKey="risk" stroke="#8B5CF6" strokeWidth={2} activeDot={{ r: 8 }} name="Risk Score" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-4">Connected Devices</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg border border-gray-200">
                                    <Watch className="w-6 h-6 text-gray-700" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">Apple Watch Series 8</p>
                                    <p className="text-xs text-green-600 font-medium">Synced 2 mins ago</p>
                                </div>
                            </div>
                            <button className="text-sm text-primary font-medium">Manage</button>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg border border-gray-200">
                                    <Smartphone className="w-6 h-6 text-gray-700" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">OMRON Connect App</p>
                                    <p className="text-xs text-gray-500">Synced 4 hours ago</p>
                                </div>
                            </div>
                            <button className="text-sm text-primary font-medium">Manage</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeartHealth;
