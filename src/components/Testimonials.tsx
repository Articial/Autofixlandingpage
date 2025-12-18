import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'BMW Owner',
    image: 'https://images.unsplash.com/photo-1603714228681-b399854b8f80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwc21pbGluZ3xlbnwxfHx8fDE3NjYwMTk3NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    quote: 'Finally, a platform that keeps me updated every step of the way. No more calling the workshop wondering when my car will be ready. Autofix is a game-changer!',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Fleet Manager',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    quote: 'Managing 15 company vehicles used to be a nightmare. Now I track all repairs, costs, and service history in one place. This saves me hours every week.',
    rating: 5
  },
  {
    name: 'Emma Williams',
    role: 'Tesla Model 3 Owner',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    quote: 'The transparent pricing is what sold me. I always know what I\'m paying for, and workshops compete for my business. It\'s like Uber for car repairs!',
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full mb-4">
            Customer Stories
          </div>
          <h2 className="text-4xl lg:text-5xl text-slate-900 mb-4">
            Trusted by Vehicle Owners & Professional Workshops
          </h2>
          <p className="text-xl text-slate-600">
            See what our community has to say about their Autofix experience.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-blue-100" />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <div className="text-slate-900">{testimonial.name}</div>
                  <div className="text-slate-600">{testimonial.role}</div>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-slate-700 italic">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
        
        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-12 border-t border-slate-200">
          <div className="text-center">
            <div className="text-3xl text-slate-900 mb-2">5,000+</div>
            <div className="text-slate-600">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-slate-900 mb-2">200+</div>
            <div className="text-slate-600">Partner Workshops</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-slate-900 mb-2">15,000+</div>
            <div className="text-slate-600">Repairs Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl text-slate-900 mb-2">4.9/5</div>
            <div className="text-slate-600">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}