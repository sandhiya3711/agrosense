import React from 'react';
import WeatherWidget from './WeatherWidget';
import CropRecommendation from './CropRecommendation';
import { BarChart3, Droplets, TrendingUp, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    return (
        <div id="dashboard" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">Farmer Dashboard</h2>
                    <p className="mt-2 text-gray-600">Your daily insights and farm status.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Weather Widget Section */}
                    <div className="lg:col-span-1">
                        <WeatherWidget />

                        {/* Quick Stats */}
                        <div className="mt-8 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <BarChart3 className="w-5 h-5 text-agro-green" />
                                Market Rates
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                                    <span className="text-gray-600">Wheat</span>
                                    <span className="font-semibold text-gray-900">₹2,125 /q</span>
                                </div>
                                <div className="flex justify-between items-center pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                                    <span className="text-gray-600">Rice</span>
                                    <span className="font-semibold text-gray-900">₹2,040 /q</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Cotton</span>
                                    <span className="font-semibold text-gray-900">₹6,080 /q</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Action Area */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                            {/* Crop Recommendation Form */}
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="h-full"
                            >
                                <CropRecommendation />
                            </motion.div>

                            {/* Smart Irrigation Status (Mock) */}
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-3 bg-blue-100 rounded-xl">
                                            <Droplets className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-800">Smart Irrigation</h3>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                            <p className="text-sm text-blue-600 font-medium mb-1">Status</p>
                                            <p className="text-lg font-bold text-gray-900">Irrigation Needed</p>
                                            <p className="text-xs text-gray-500 mt-1">Soil moisture is low (22%)</p>
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-gray-600">Water Tank Level</span>
                                                <span className="font-bold text-gray-900">78%</span>
                                            </div>
                                            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-blue-500 rounded-full" style={{ width: '78%' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button className="w-full mt-8 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                                    Start Irrigation (2 hrs)
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
