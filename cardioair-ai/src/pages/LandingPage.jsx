import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Wind, Heart, Shield, ArrowRight, MapPin, BarChart2 } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background font-sans">
            {/* Navigation */}
            <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
                <div className="flex items-center gap-2 text-primary font-bold text-xl">
                    <Activity className="w-8 h-8" />
                    <span>CardioAir</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
                    <a href="#features" className="hover:text-primary transition-colors">Features</a>
                    <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
                    <a href="#research" className="hover:text-primary transition-colors">Research</a>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/login" className="text-gray-600 hover:text-primary font-medium">Log In</Link>
                    <Link to="/dashboard" className="px-5 py-2.5 bg-primary text-white rounded-full font-medium hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/30">
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-50 rounded-full blur-3xl opacity-50"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-12 md:mb-0">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-sm font-medium mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            AI-Powered Health Monitoring
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Monitor Air Quality. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                Protect Your Heart.
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                            The first intelligent platform connecting environmental data with your cardiovascular health. Get real-time alerts and AI-driven insights.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/dashboard" className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/30">
                                Start Monitoring
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/demo" className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-bold text-lg hover:bg-gray-50 transition-all">
                                View Live Demo
                            </Link>
                        </div>
                    </div>

                    <div className="md:w-1/2 relative">
                        <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 max-w-md mx-auto">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-gray-500 text-sm font-medium">Current Status</h3>
                                    <p className="text-2xl font-bold text-gray-900">Good Quality</p>
                                </div>
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                    <Wind className="w-6 h-6" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-primary">
                                        <Heart className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Heart Rate</p>
                                        <p className="text-lg font-bold text-gray-900">72 <span className="text-sm font-normal text-gray-500">BPM</span></p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-500">
                                        <Activity className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Risk Score</p>
                                        <p className="text-lg font-bold text-gray-900">Low <span className="text-sm font-normal text-green-500">(Stable)</span></p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <MapPin className="w-4 h-4" />
                                    <span>San Francisco, CA (AQI 42)</span>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-10 -right-10 w-20 h-20 bg-teal-400 rounded-full opacity-20 blur-xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-400 rounded-full opacity-20 blur-xl"></div>
                    </div>
                </div>
            </header>

            {/* Features Section */}
            <section id="features" className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose CardioAir?</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Advanced technology integration for complete cardiovascular protection.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            {
                                icon: Wind,
                                title: "Real-time AQI Monitoring",
                                desc: "Precise hyper-local air quality data including PM2.5, PM10, NO2, and CO levels."
                            },
                            {
                                icon: BarChart2,
                                title: "Smart Heart Analysis",
                                desc: "Continuous tracking of Heart Rate, BP, and HRV correlated with environmental factors."
                            },
                            {
                                icon: Shield,
                                title: "AI Risk Prediction",
                                desc: "Proprietary algorithms predict cardiac stress risks before they become emergencies."
                            }
                        ].map((feature, i) => (
                            <div key={i} className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 group">
                                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform text-2xl">
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
                        <p className="text-xl text-gray-600">Three simple steps to better heart health.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        <div className="absolute top-12 left-0 w-full h-0.5 bg-gray-200 hidden md:block z-0"></div>

                        {[
                            { step: "01", title: "Connect Devices", desc: "Sync your smartwatch and set your location sensors." },
                            { step: "02", title: "Monitor Real-time", desc: "View live environmental and biological data on your dashboard." },
                            { step: "03", title: "Get AI Insights", desc: "Receive personalized alerts and health recommendations." }
                        ].map((item, i) => (
                            <div key={i} className="relative z-10 flex flex-col items-center text-center">
                                <div className="w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center text-2xl font-bold text-primary mb-6 border-4 border-gray-50">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-gray-600 max-w-xs">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center gap-2 mb-4 md:mb-0">
                            <Activity className="w-6 h-6 text-primary" />
                            <span className="font-bold text-xl">CardioAir</span>
                        </div>
                        <div className="text-gray-400 text-sm">
                            © 2026 CardioAir AI. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
