import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveCarousel from './components/InteractiveCarousel';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <InteractiveCarousel />
        <Dashboard />

        {/* Call to Action */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Ready to transform your farm?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12">
              Join thousands of farmers using AgroSense AI to increase yields and reduce costs.
            </p>
            <button className="bg-agro-green text-white px-8 py-3 rounded-full text-lg font-bold hover:bg-agro-dark transition-colors shadow-lg shadow-green-200">
              Get Started for Free
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">&copy; 2026 AgroSense AI. Transforming Agriculture.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
