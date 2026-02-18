import React from 'react';
import { FileText, Download, Share2, Calendar } from 'lucide-react';

const reports = [
    { id: 1, title: 'Weekly Heart Health Summary', date: 'Feb 10, 2026', size: '1.2 MB' },
    { id: 2, title: 'Monthly Environmental Exposure Analysis', date: 'Feb 01, 2026', size: '2.5 MB' },
    { id: 3, title: 'Cardiologist Consultation Export', date: 'Jan 28, 2026', size: '0.8 MB' },
    { id: 4, title: 'Annual Risk Assessment', date: 'Jan 01, 2026', size: '5.1 MB' },
];

const Reports = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Health Reports</h1>
                    <p className="text-gray-500">Download and share your detailed health analytics</p>
                </div>
                <button className="px-4 py-2 bg-primary text-white rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-sm">
                    <FileText className="w-4 h-4" />
                    Generate New Report
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-gray-900">Report Name</th>
                            <th className="px-6 py-4 font-semibold text-gray-900">Date Generated</th>
                            <th className="px-6 py-4 font-semibold text-gray-900">Size</th>
                            <th className="px-6 py-4 font-semibold text-gray-900 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {reports.map((report) => (
                            <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-50 text-primary rounded-lg">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <span className="font-medium text-gray-900">{report.title}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        {report.date}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-500 text-sm font-mono">{report.size}</td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 text-gray-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors" title="Download">
                                            <Download className="w-5 h-5" />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors" title="Share">
                                            <Share2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Reports;
