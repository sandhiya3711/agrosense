import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { CloudRain, Droplets, Sprout, Bug, TrendingUp, ArrowRight } from 'lucide-react';
import DiseaseDetectionDemo from './DiseaseDetectionDemo';

const cards = [
    {
        id: 1,
        title: "Weather Advisory",
        description: "Real-time weather updates and crop-specific advice based on IMD data.",
        icon: <CloudRain className="w-12 h-12 text-blue-500" />,
        color: "bg-blue-50",
        gradient: "from-blue-400 to-blue-600"
    },
    {
        id: 2,
        title: "Smart Irrigation",
        description: "AI-driven irrigation schedules to save up to 40% water usage.",
        icon: <Droplets className="w-12 h-12 text-cyan-500" />,
        color: "bg-cyan-50",
        gradient: "from-cyan-400 to-cyan-600"
    },
    {
        id: 3,
        title: "Fertilizer Opt.",
        description: "Optimize soil health with precise fertilizer recommendations.",
        icon: <Sprout className="w-12 h-12 text-green-500" />,
        color: "bg-green-50",
        gradient: "from-green-400 to-green-600"
    },
    {
        id: 4,
        title: "Disease Detection",
        description: "Instant diagnosis of crop diseases from leaf photos using CNN models.",
        icon: <Bug className="w-12 h-12 text-red-500" />,
        color: "bg-red-50",
        gradient: "from-red-400 to-red-600"
    },
    {
        id: 5,
        title: "Yield Prediction",
        description: "Forecast harvest quantity and potential profit for better planning.",
        icon: <TrendingUp className="w-12 h-12 text-yellow-500" />,
        color: "bg-yellow-50",
        gradient: "from-yellow-400 to-yellow-600"
    }
];

const InteractiveCarousel = () => {
    const containerRef = useRef(null);
    const [width, setWidth] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (containerRef.current) {
            setWidth(containerRef.current.scrollWidth - containerRef.current.offsetWidth);
        }
    }, []);

    const handleCardClick = (id) => {
        if (id === 4) {
            setIsModalOpen(true);
        }
    };

    return (
        <div className="py-16 bg-gray-50 overflow-hidden">
            <DiseaseDetectionDemo isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                <h2 className="text-3xl font-bold text-gray-900">AgroSense Capabilities</h2>
                <p className="mt-2 text-lg text-gray-600">Drag to explore. Click "Disease Detection" for a demo.</p>
            </div>

            <motion.div
                ref={containerRef}
                className="cursor-grab active:cursor-grabbing"
            >
                <motion.div
                    drag="x"
                    dragConstraints={{ right: 0, left: -width }}
                    whileTap={{ cursor: "grabbing" }}
                    className="flex gap-6 px-4 sm:px-6 lg:px-8 pb-10"
                >
                    {cards.map((card) => (
                        <motion.div
                            key={card.id}
                            onClick={() => handleCardClick(card.id)}
                            className={`min-w-[300px] h-[400px] rounded-3xl p-8 shadow-xl flex flex-col justify-between relative overflow-hidden bg-white hover:shadow-2xl transition-shadow duration-300 ${card.id === 4 ? 'cursor-pointer ring-2 ring-offset-2 ring-agro-green' : ''}`}
                            whileHover={{ scale: 1.02, y: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.gradient} opacity-20 rounded-bl-full -mr-8 -mt-8`} />

                            <div>
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 bg-white shadow-sm border border-gray-100`}>
                                    {card.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">{card.title}</h3>
                                <p className="text-gray-600 leading-relaxed font-medium">
                                    {card.description}
                                </p>
                            </div>

                            <div className="flex items-center text-agro-green font-semibold group">
                                <span>{card.id === 4 ? "Try Demo" : "Learn more"}</span>
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default InteractiveCarousel;
