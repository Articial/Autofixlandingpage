import React from 'react';
import { MessageSquare, Activity, DollarSign, FileCheck, Network } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Online Vehicle Problem Submission',
    description: 'Submit issues anytime with photos, videos, and detailed descriptions. No need to visit in person.'
  },
  {
    icon: Activity,
    title: 'Real-Time Repair Status Tracking',
    description: 'Know exactly where your vehicle is in the repair process with live updates and notifications.'
  },
  {
    icon: DollarSign,
    title: 'Transparent Cost Estimation',
    description: 'Get clear, itemized cost breakdowns before work begins. No hidden fees or surprise charges.'
  },
  {
    icon: FileCheck,
    title: 'Digital Service History',
    description: 'All your service records in one place. Access repair history, invoices, and receipts anytime.'
  },
  {
    icon: Network,
    title: 'Professional Workshop Network',
    description: 'Connect with verified, trusted workshops. Read reviews and choose the best fit for your needs.'
  }
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full mb-4">
            Key Features
          </div>
          <h2 className="text-4xl lg:text-5xl text-slate-900 mb-4">
            Everything You Need in One Platform
          </h2>
          <p className="text-xl text-slate-600">
            Autofix brings transparency, efficiency, and control to vehicle servicing.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-slate-50 hover:bg-white rounded-2xl p-8 transition-all hover:shadow-xl border border-transparent hover:border-slate-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-xl text-slate-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}