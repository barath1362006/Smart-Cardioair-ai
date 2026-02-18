import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const StatCard = ({ title, value, unit, trend, trendValue, icon: Icon, color }) => {
    const getTrendIcon = () => {
        if (trend === 'up') return <ArrowUp className="w-4 h-4" />;
        if (trend === 'down') return <ArrowDown className="w-4 h-4" />;
        return <Minus className="w-4 h-4" />;
    };

    const getTrendColor = () => {
        if (trend === 'up') return 'text-red-500'; // Usually bad for health metrics if high? Context dependent.
        // actually let's make it generic or prop-based, but for now:
        if (title.includes('Quality')) return trend === 'up' ? 'text-red-500' : 'text-green-500';
        return 'text-blue-500';
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
                        <span className="text-sm text-gray-400 font-medium">{unit}</span>
                    </div>
                </div>
                <div className={twMerge("p-3 rounded-xl bg-opacity-10", color)}>
                    <Icon className={twMerge("w-6 h-6", color.replace('bg-', 'text-'))} />
                </div>
            </div>

            <div className="flex items-center gap-2 text-sm">
                <span className={clsx("flex items-center font-medium", getTrendColor())}>
                    {getTrendIcon()}
                    {trendValue}
                </span>
                <span className="text-gray-400">vs last 24h</span>
            </div>
        </div>
    );
};

export default StatCard;
