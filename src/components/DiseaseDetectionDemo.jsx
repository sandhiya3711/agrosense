import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';

const DiseaseDetectionDemo = ({ isOpen, onClose }) => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [image, setImage] = useState(null);

    const handleUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => setImage(e.target.result);
            reader.readAsDataURL(file);
            simulateDetection();
        }
    };

    const simulateDetection = async () => {
        setLoading(true);
        setResult(null);

        try {
            // In a real app, we would send the image file
            // const formData = new FormData();
            // formData.append('image', file);

            const response = await fetch('http://localhost:5000/api/disease-detection', {
                method: 'POST',
            });
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error("Error detecting disease:", error);
            alert("Failed to connect to AI server.");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden relative"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">AI Disease Detection</h2>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Image Upload/Preview Section */}
                            <div className="space-y-4">
                                <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden border-2 border-dashed border-gray-300 flex items-center justify-center group">
                                    {image ? (
                                        <>
                                            <img src={image} alt="Uploaded leaf" className="w-full h-full object-cover" />
                                            {loading && (
                                                <motion.div
                                                    className="absolute inset-0 bg-green-500/20"
                                                    initial={{ top: "0%", height: "0%" }}
                                                    animate={{ top: ["0%", "100%", "0%"], height: ["10%", "10%", "10%"] }}
                                                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                                />
                                            )}
                                        </>
                                    ) : (
                                        <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-agro-green hover:bg-green-50/50 transition-colors">
                                            <Upload className="w-12 h-12 mb-2" />
                                            <span className="text-sm font-medium">Upload Leaf Photo</span>
                                            <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
                                        </label>
                                    )}
                                </div>
                                {image && !loading && (
                                    <button
                                        onClick={() => setImage(null)}
                                        className="text-sm text-red-500 hover:text-red-600 font-medium"
                                    >
                                        Remove & Upload New
                                    </button>
                                )}
                            </div>

                            {/* Analysis Results Section */}
                            <div className="flex flex-col justify-center">
                                {loading ? (
                                    <div className="text-center space-y-4">
                                        <Loader2 className="w-10 h-10 animate-spin text-agro-green mx-auto" />
                                        <p className="text-gray-600 font-medium">Analyzing leaf patterns...</p>
                                        <p className="text-xs text-gray-400">Running CNN Model (v2.4)</p>
                                    </div>
                                ) : result ? (
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="space-y-4"
                                    >
                                        <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
                                            <div className="flex items-center gap-2 mb-2">
                                                <AlertTriangle className="w-5 h-5 text-red-500" />
                                                <h3 className="font-bold text-red-700">Disease Detected</h3>
                                            </div>
                                            <p className="text-2xl font-bold text-gray-900">{result.disease}</p>
                                            <p className="text-sm text-gray-500">Confidence: {result.confidence}</p>
                                        </div>

                                        <div className="bg-green-50 border border-green-100 p-4 rounded-xl">
                                            <div className="flex items-center gap-2 mb-2">
                                                <CheckCircle className="w-5 h-5 text-green-600" />
                                                <h3 className="font-bold text-green-800">Recommended Treatment</h3>
                                            </div>
                                            <ul className="space-y-2">
                                                {result.treatment.map((item, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <div className="text-center text-gray-400">
                                        <p>Upload an image to see AI analysis results.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default DiseaseDetectionDemo;
