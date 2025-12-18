import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-black via-slate-950 to-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
      
      <div className="container mx-auto px-6 py-20 lg:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="inline-block px-4 py-2 bg-green-500/10 border border-green-400/30 rounded-full">
              <span className="text-green-400">🚗 The Future of Vehicle Service</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl xl:text-7xl text-white">
              Smarter Vehicle Repairs. <span className="text-green-400">Zero Hassle.</span>
            </h1>
            
            <p className="text-xl text-slate-300 max-w-xl">
              Track your vehicle service, submit problems online, and get transparent repairs — all in one platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group px-8 py-4 bg-green-500 hover:bg-green-600 text-black rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/50">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 rounded-xl transition-all flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                See How It Works
              </button>
            </div>
            
            <div className="flex items-center gap-8 pt-8">
              <div>
                <div className="text-3xl">5,000+</div>
                <div className="text-slate-400">Active Users</div>
              </div>
              <div className="w-px h-12 bg-slate-700"></div>
              <div>
                <div className="text-3xl">200+</div>
                <div className="text-slate-400">Partner Workshops</div>
              </div>
              <div className="w-px h-12 bg-slate-700"></div>
              <div>
                <div className="text-3xl">4.9★</div>
                <div className="text-slate-400">Average Rating</div>
              </div>
            </div>
          </div>
          
          {/* Right Visual */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-green-500/30 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -right-4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1761264889291-52edcd3979b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBkYXNoYm9hcmQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NjAxMzcxNnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern Car Dashboard"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}