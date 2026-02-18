import React from 'react';
import { MapPin, Wind, CloudRain, Sun, Info } from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine
} from 'recharts';

const forecastData = [
    { time: '12 PM', aqi: 45 },
    { time: '1 PM', aqi: 48 },
    { time: '2 PM', aqi: 52 },
    { time: '3 PM', aqi: 65 },
    { time: '4 PM', aqi: 72 },
    { time: '5 PM', aqi: 55 },
    { time: '6 PM', aqi: 42 },
    { time: '7 PM', aqi: 38 },
];

const pollutants = [
    { name: 'PM2.5', value: 12, unit: 'µg/m³', status: 'Good', color: 'bg-green-500' },
    { name: 'PM10', value: 28, unit: 'µg/m³', status: 'Good', color: 'bg-green-500' },
    { name: 'NO2', value: 18, unit: 'ppb', status: 'Good', color: 'bg-green-500' },
    { name: 'CO', value: 450, unit: 'ppb', status: 'Moderate', color: 'bg-yellow-500' },
    { name: 'O3', value: 35, unit: 'ppb', status: 'Good', color: 'bg-green-500' },
    { name: 'SO2', value: 5, unit: 'ppb', status: 'Good', color: 'bg-green-500' },
];

const AirQuality = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Live Air Quality</h1>
                    <div className="flex items-center gap-2 text-gray-500 mt-1">
                        <MapPin className="w-4 h-4" />
                        <span>San Francisco, CA</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200 text-sm font-medium">
                        <Sun className="w-4 h-4 text-orange-500" />
                        24°C Sunny
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200 text-sm font-medium">
                        <Wind className="w-4 h-4 text-blue-500" />
                        12 km/h NW
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Map Section */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-gray-200 rounded-2xl h-96 w-full relative overflow-hidden group">
                        {/* Simulated Map */}
                        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-122.4194,37.7749,12,0/800x600?access_token=Pk')] bg-cover bg-center opacity-80" />

                        {/* Simulated Heatmap Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 via-yellow-500/10 to-transparent pointer-events-none" />

                        {/* Fallback for image */}
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-100">
                            <p>Interactive Map Component</p>
                        </div>

                        {/* Map Markers */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className="relative">
                                <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-xs font-bold whitespace-nowrap">You are here</div>
                            </div>
                        </div>

                        <div className="absolute top-1/3 left-1/3">
                            <div className="relative group/marker cursor-pointer">
                                <div className="w-3 h-3 bg-yellow-400 rounded-full border-2 border-white shadow-lg"></div>
                                <div className="absolute opacity-0 group-hover/marker:opacity-100 bottom-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-2 py-1 rounded text-xs whitespace-nowrap transition-opacity">
                                    AQI: 65
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-2/3 right-1/4">
                            <div className="relative group/marker cursor-pointer">
                                <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
                                <div className="absolute opacity-0 group-hover/marker:opacity-100 bottom-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-2 py-1 rounded text-xs whitespace-nowrap transition-opacity">
                                    AQI: 42
                                </div>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md text-xs space-y-2">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-green-500"></span> Good (0-50)
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-yellow-400"></span> Moderate (51-100)
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-orange-500"></span> Unhealthy (101-150)
                            </div>
                        </div>
                    </div>

                    {/* Pollutant Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {pollutants.map((p) => (
                            <div key={p.name} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                                <h3 className="text-gray-500 font-medium text-sm">{p.name}</h3>
                                <p className="text-2xl font-bold text-gray-900 my-1">{p.value} <span className="text-xs text-gray-400 font-normal">{p.unit}</span></p>
                                <span className={`px-2 py-0.5 rounded-full text-xs text-white font-medium ${p.color}`}>
                                    {p.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">AQI Forecast</h3>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={forecastData}>
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px' }} />
                                    <ReferenceLine y={50} stroke="#22c55e" strokeDasharray="3 3" />
                                    <Bar dataKey="aqi" fill="#2DD4BF" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <p className="text-sm text-gray-500 mt-4 text-center">
                            Air quality is expected to degrade slightly around 4 PM.
                        </p>
                    </div>

                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-100 text-primary rounded-xl shrink-0">
                                <Info className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-2">Health Impact</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Current air quality is considered satisfactory, and air pollution poses little or no risk.
                                </p>
                                <div className="mt-4 pt-4 border-t border-blue-200">
                                    <h4 className="font-bold text-xs text-blue-800 uppercase mb-2">Recommendation</h4>
                                    <p className="text-sm text-gray-600">Perfect time for outdoor activities.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AirQuality;
