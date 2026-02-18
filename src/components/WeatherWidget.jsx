import React, { useState, useEffect } from 'react';
import { CloudRain, Wind, Droplets, Sun, Cloud, CloudLightning } from 'lucide-react';

const WeatherWidget = () => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/weather')
            .then(res => res.json())
            .then(data => {
                setWeather(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch weather:", err);
                setLoading(false);
            });
    }, []);

    if (loading || !weather) {
        return (
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg h-64 flex items-center justify-center">
                <p className="animate-pulse">Loading Weather...</p>
            </div>
        );
    }

    const getWeatherIcon = (condition) => {
        switch (condition) {
            case 'sunny': return <Sun className="w-10 h-10 text-yellow-300 animate-pulse" />;
            case 'rainy': return <CloudRain className="w-10 h-10 text-blue-200" />;
            case 'stormy': return <CloudLightning className="w-10 h-10 text-gray-200" />;
            default: return <Cloud className="w-10 h-10 text-white" />;
        }
    };

    return (
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h3 className="text-blue-100 font-medium mb-1">Current Weather</h3>
                    <p className="text-2xl font-bold">{weather.city}</p>
                </div>
                {getWeatherIcon(weather.condition)}
            </div>

            <div className="flex items-center mb-8">
                <span className="text-6xl font-bold">{weather.temperature}°</span>
                <span className="text-2xl mt-4 ml-1 opacity-80">C</span>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-blue-400 pt-6">
                <div className="text-center">
                    <div className="flex justify-center mb-2">
                        <Wind className="w-5 h-5 text-blue-200" />
                    </div>
                    <p className="text-sm text-blue-100">Wind</p>
                    <p className="font-semibold">{weather.wind_speed} km/h</p>
                </div>
                <div className="text-center border-l border-blue-400">
                    <div className="flex justify-center mb-2">
                        <Droplets className="w-5 h-5 text-blue-200" />
                    </div>
                    <p className="text-sm text-blue-100">Humidity</p>
                    <p className="font-semibold">{weather.humidity}%</p>
                </div>
                <div className="text-center border-l border-blue-400">
                    <div className="flex justify-center mb-2">
                        <CloudRain className="w-5 h-5 text-blue-200" />
                    </div>
                    <p className="text-sm text-blue-100">Rain</p>
                    <p className="font-semibold">{weather.rain_probability}%</p>
                </div>
            </div>
        </div>
    );
};

export default WeatherWidget;
