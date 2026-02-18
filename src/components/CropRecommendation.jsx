import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sprout, Check } from 'lucide-react';

const CropRecommendation = () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const [formData, setFormData] = useState({ n: '', p: '', k: '', ph: '', rainfall: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/crop-recommendation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error("Error recommending crop:", error);
            alert("Failed to connect to AI server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 h-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-100 rounded-xl">
                    <Sprout className="w-6 h-6 text-agro-green" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Crop Recommendation</h3>
            </div>

            {!result ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nitrogen (N)</label>
                            <input name="n" value={formData.n} onChange={handleChange} type="number" className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-agro-green focus:border-transparent outline-none transition-all" placeholder="e.g. 90" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phosphorus (P)</label>
                            <input name="p" value={formData.p} onChange={handleChange} type="number" className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-agro-green focus:border-transparent outline-none transition-all" placeholder="e.g. 42" required />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Potassium (K)</label>
                            <input name="k" value={formData.k} onChange={handleChange} type="number" className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-agro-green focus:border-transparent outline-none transition-all" placeholder="e.g. 43" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">pH Level</label>
                            <input name="ph" value={formData.ph} onChange={handleChange} type="number" step="0.1" className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-agro-green focus:border-transparent outline-none transition-all" placeholder="e.g. 6.5" required />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Rainfall (mm)</label>
                        <input name="rainfall" value={formData.rainfall} onChange={handleChange} type="number" className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-agro-green focus:border-transparent outline-none transition-all" placeholder="e.g. 200" required />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-agro-green text-white py-3 rounded-xl font-bold hover:bg-agro-dark transition-colors shadow-lg shadow-green-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? 'Analyzing Soil Data...' : 'Get Recommendation'}
                    </button>
                </form>
            ) : (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-4"
                >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-agro-green" />
                    </div>
                    <p className="text-sm text-gray-500 mb-1">Best Crop to Grow</p>
                    <h4 className="text-3xl font-bold text-agro-green mb-2">{result.crop}</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
                        {result.reason}
                    </p>
                    <button
                        onClick={() => setResult(null)}
                        className="mt-6 text-sm text-agro-green font-medium hover:text-agro-dark underline"
                    >
                        Analyze Another Sample
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default CropRecommendation;
