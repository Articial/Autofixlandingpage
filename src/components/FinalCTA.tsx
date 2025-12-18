import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const benefits = [
  'Free to sign up, no credit card required',
  'Add unlimited vehicles to your account',
  'Access to 200+ verified workshops',
  'Real-time repair tracking & notifications'
];

export function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-black via-slate-950 to-green-950 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="container mx-auto px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-6xl text-white mb-6">
            Create Your Free Account Today
          </h2>
          <p className="text-xl text-green-100 mb-12">
            Join thousands of smart vehicle owners who've taken control of their car repairs.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 text-white">
                <CheckCircle2 className="w-6 h-6 text-green-300 flex-shrink-0" />
                <span className="text-left">{benefit}</span>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-10 py-5 bg-green-500 text-black rounded-xl transition-all hover:scale-105 shadow-2xl flex items-center justify-center gap-2">
              Sign Up Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl hover:bg-white/20 transition-all">
              Contact Sales
            </button>
          </div>
          
          <p className="text-green-100 mt-8">
            Already have an account? <a href="#" className="text-white underline hover:no-underline">Log in here</a>
          </p>
        </div>
      </div>
    </section>
  );
}