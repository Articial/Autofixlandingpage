import React from 'react';
import { Car, FileText, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: Car,
    title: 'Add Your Vehicle',
    description: 'Register your car in seconds with basic details. Build your complete digital vehicle profile.',
    number: '01'
  },
  {
    icon: FileText,
    title: 'Submit a Problem',
    description: 'Describe the issue online with photos and details. Get matched with the right workshop.',
    number: '02'
  },
  {
    icon: TrendingUp,
    title: 'Track Repair Progress',
    description: 'Monitor every step in real-time. Get cost estimates, updates, and notifications instantly.',
    number: '03'
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full mb-4">
            Simple Process
          </div>
          <h2 className="text-4xl lg:text-5xl text-slate-900 mb-4">
            How Autofix Works
          </h2>
          <p className="text-xl text-slate-600">
            Get your vehicle serviced in three simple steps. No phone calls, no surprises.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-green-300 to-transparent"></div>
              )}
              
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow relative">
                {/* Number Badge */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-green-500 text-black rounded-xl flex items-center justify-center shadow-lg">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-500 transition-colors">
                  <step.icon className="w-8 h-8 text-green-500 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl text-slate-900 mb-3">
                  {step.title}
                </h3>
                
                <p className="text-slate-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}