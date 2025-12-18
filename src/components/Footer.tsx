import React from 'react';
import { Wrench, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { NavigationContext } from '../App';

export function Footer() {
  const { navigate } = React.useContext(NavigationContext);

  return (
    <footer className="bg-black text-slate-300 py-16 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Wrench className="w-6 h-6 text-black" />
              </div>
              <span className="text-2xl text-white">Autofix</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md">
              The modern platform connecting vehicle owners with professional workshops. Track repairs, get transparent pricing, and take control of your vehicle service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h3 className="text-white mb-4">Product</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => navigate('features')}
                  className="hover:text-white transition-colors text-left"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate('how-it-works')}
                  className="hover:text-white transition-colors text-left"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate('pricing')}
                  className="hover:text-white transition-colors text-left"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigate('workshops')}
                  className="hover:text-white transition-colors text-left"
                >
                  For Workshops
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white mb-4">Account</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Login</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sign Up</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500">
            © 2024 Autofix. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}