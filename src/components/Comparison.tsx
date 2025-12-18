import React from 'react';
import { Check, X } from 'lucide-react';

const comparisons = [
  {
    feature: 'Online Problem Submission',
    autofix: true,
    traditional: false
  },
  {
    feature: 'Real-Time Status Updates',
    autofix: true,
    traditional: false
  },
  {
    feature: 'Transparent Pricing',
    autofix: true,
    traditional: false
  },
  {
    feature: 'Digital Service History',
    autofix: true,
    traditional: false
  },
  {
    feature: 'Workshop Comparison',
    autofix: true,
    traditional: false
  },
  {
    feature: 'Instant Cost Estimates',
    autofix: true,
    traditional: false
  },
  {
    feature: '24/7 Access to Your Data',
    autofix: true,
    traditional: false
  }
];

export function Comparison() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-green-500/20 text-green-400 rounded-full mb-4 border border-green-400/30">
            The Autofix Advantage
          </div>
          <h2 className="text-4xl lg:text-5xl text-white mb-4">
            Why Choose Autofix
          </h2>
          <p className="text-xl text-slate-400">
            See how Autofix transforms the traditional workshop experience with transparency, efficiency, and complete control.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">
            {/* Header */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-slate-900/50 border-b border-slate-800">
              <div className="text-slate-400">Feature</div>
              <div className="text-center">
                <div className="inline-block px-4 py-2 bg-green-500 text-black rounded-lg">
                  Autofix
                </div>
              </div>
              <div className="text-center text-slate-400">Traditional Workshop</div>
            </div>
            
            {/* Comparison Rows */}
            {comparisons.map((item, index) => (
              <div 
                key={index}
                className="grid grid-cols-3 gap-4 p-6 border-b border-slate-700/50 last:border-b-0 hover:bg-slate-700/30 transition-colors"
              >
                <div className="text-white">{item.feature}</div>
                
                <div className="flex justify-center">
                  {item.autofix ? (
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                      <X className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
                
                <div className="flex justify-center">
                  {item.traditional ? (
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 bg-red-500/30 rounded-full flex items-center justify-center">
                      <X className="w-5 h-5 text-red-300" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-slate-400 mb-6">
              Join thousands of vehicle owners who've made the switch
            </p>
            <button className="px-8 py-4 bg-green-500 hover:bg-green-600 text-black rounded-xl transition-all shadow-lg shadow-green-500/50">
              Get Started with Autofix
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}