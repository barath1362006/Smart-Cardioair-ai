import React, { useState } from 'react';
import {
    AlertTriangle,
    CheckCircle,
    HelpCircle,
    ChevronDown,
    ChevronUp,
    Activity,
    Wind,
    Clock,
    User
} from 'lucide-react';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip
} from 'recharts';

const RiskGauge = ({ value }) => {
    const data = [
        { name: 'Lo', value: 33, color: '#10B981' },
        { name: 'Med', value: 33, color: '#F59E0B' },
        { name: 'Hi', value: 33, color: '#EF4444' },
    ];

    // Calculate needle rotation: 0 to 180 degrees
    const rotation = (value / 100) * 180;

    return (
        <div className="relative h-64 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="70%"
                        startAngle={180}
                        endAngle={0}
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={2}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            {/* Needle */}
            <div
                className="absolute bottom-[30%] left-1/2 w-1 h-24 bg-gray-800 rounded-full origin-bottom transition-transform duration-1000 ease-out z-10"
                style={{ transform: `translateX(-50%) rotate(${rotation - 90}deg)` }}
            >
                <div className="absolute -bottom-2 -left-3 w-8 h-8 bg-gray-900 rounded-full border-4 border-white"></div>
            </div>

            <div className="absolute bottom-[10%] flex flex-col items-center">
                <span className="text-4xl font-bold text-gray-900">{value}%</span>
                <span className="text-sm text-gray-500 font-medium uppercase tracking-wide">Probable Risk</span>
            </div>
        </div>
    );
};

const RiskAnalysis = () => {
    const [expandedFactor, setExpandedFactor] = useState(null);

    const contributingFactors = [
        {
            id: 1,
            name: 'AQI Exposure',
            impact: 'High',
            value: 'High PM2.5 (145)',
            desc: 'Prolonged exposure to PM2.5 particles increases arterial inflammation.',
            icon: Wind,
            color: 'text-red-500',
            bg: 'bg-red-50'
        },
        {
            id: 2,
            name: 'Heart Rate Variability',
            impact: 'Moderate',
            value: 'Low (32ms)',
            desc: 'Reduced HRV suggests higher stress on the cardiovascular system.',
            icon: Activity,
            color: 'text-orange-500',
            bg: 'bg-orange-50'
        },
        {
            id: 3,
            name: 'Duration Outdoors',
            impact: 'Low',
            value: '45 mins',
            desc: 'Time spent outdoors in current conditions is within acceptable limits.',
            icon: Clock,
            color: 'text-blue-500',
            bg: 'bg-blue-50'
        },
        {
            id: 4,
            name: 'Age Factor',
            impact: 'Info',
            value: '45 yrs',
            desc: 'Age enters a higher risk bracket for environmentally induced stress.',
            icon: User,
            color: 'text-gray-500',
            bg: 'bg-gray-50'
        },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">AI Risk Analysis</h1>
                    <p className="text-gray-500">Predictive insights powered by CardioAir Neural Engine</p>
                </div>
                <div className="flex gap-2">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium border border-purple-200">
                        Model Confidence: 94%
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Col: Prediction & Explanation */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Current Risk Assessment</h3>
                        <RiskGauge value={68} />
                        <div className="mt-4 p-4 bg-orange-50 rounded-xl text-left border border-orange-100">
                            <p className="text-sm text-orange-800 font-medium">
                                <AlertTriangle className="w-4 h-4 inline mr-2 text-orange-600" />
                                Cardiovascular stress markers are elevated.
                            </p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl shadow-lg text-white">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-indigo-200" />
                            Why this prediction?
                        </h3>
                        <p className="text-indigo-100 text-sm leading-relaxed mb-4">
                            Our AI detected a correlation between the sudden spike in PM2.5 levels (14:00 - 16:00) and a 12% drop in your Heart Rate Variability.
                        </p>
                        <p className="text-indigo-100 text-sm leading-relaxed">
                            This pattern historically precedes a blood pressure elevation event in 78% of observed cases for your profile.
                        </p>
                    </div>
                </div>

                {/* Right Col: Factors & Recommendations */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Contributing Factors */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Contributing Factors</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {contributingFactors.map((factor) => (
                                <div
                                    key={factor.id}
                                    className={`p-4 rounded-xl border border-gray-100 transition-all duration-300 cursor-pointer ${expandedFactor === factor.id ? 'bg-white shadow-md ring-2 ring-primary/20' : 'bg-white hover:bg-gray-50'}`}
                                    onClick={() => setExpandedFactor(expandedFactor === factor.id ? null : factor.id)}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg ${factor.bg}`}>
                                                <factor.icon className={`w-5 h-5 ${factor.color}`} />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{factor.name}</h4>
                                                <p className="text-sm text-gray-500 font-medium">{factor.value}</p>
                                            </div>
                                        </div>
                                        <div className="text-gray-400">
                                            {expandedFactor === factor.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                        </div>
                                    </div>

                                    {/* Expandable Explanation */}
                                    <div className={`grid transition-all duration-300 ease-in-out ${expandedFactor === factor.id ? 'grid-rows-[1fr] opacity-100 mt-3 pt-3 border-t border-gray-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                        <div className="overflow-hidden">
                                            <p className="text-sm text-gray-600 leading-relaxed">{factor.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recommendations */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">AI Recommendations</h3>
                        <div className="space-y-4">
                            <div className="group bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 shrink-0 group-hover:scale-110 transition-transform">
                                    <CheckCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Reduce Outdoor Exposure</h4>
                                    <p className="text-sm text-gray-600 mt-1">
                                        PM2.5 levels are critical. Stay indoors with windows closed for the next 4 hours.
                                    </p>
                                </div>
                            </div>
                            <div className="group bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex gap-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-primary shrink-0 group-hover:scale-110 transition-transform">
                                    <Activity className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Preventive Breathing Exercise</h4>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Perform the "4-7-8" breathing technique to improve HRV and reduce cardiac stress.
                                    </p>
                                    <button className="mt-2 text-sm text-primary font-bold hover:underline">Start Guided Session</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RiskAnalysis;
