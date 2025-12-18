import React from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  BarChart3,
  Clock,
  Star,
  Smartphone,
  Shield,
  Zap,
  HeadphonesIcon
} from 'lucide-react';
import { Footer } from '../components/Footer';
import { NavigationContext } from '../App';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Grow Your Customer Base',
    description: 'Connect with thousands of vehicle owners actively looking for trusted workshops.'
  },
  {
    icon: DollarSign,
    title: 'Increase Revenue',
    description: 'Fill empty service slots and maximize your workshop capacity with automated booking.'
  },
  {
    icon: BarChart3,
    title: 'Business Analytics',
    description: 'Track performance, monitor trends, and make data-driven decisions to grow your business.'
  },
  {
    icon: Users,
    title: 'Customer Management',
    description: 'Manage all customer relationships, service history, and communications in one place.'
  },
  {
    icon: Clock,
    title: 'Save Time',
    description: 'Automate scheduling, quotes, and customer updates to focus on what matters - repairs.'
  },
  {
    icon: Star,
    title: 'Build Your Reputation',
    description: 'Collect reviews and ratings to establish trust and attract more customers.'
  }
];

const features = [
  {
    title: 'Job Management System',
    description: 'Complete workflow from inquiry to completion with automated status updates.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800'
  },
  {
    title: 'Digital Quotes & Invoicing',
    description: 'Send professional quotes and invoices instantly with itemized breakdowns.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800'
  },
  {
    title: 'Customer Communication',
    description: 'Built-in messaging, photo sharing, and automated notifications keep customers informed.',
    image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800'
  },
  {
    title: 'Payment Processing',
    description: 'Secure payment collection with multiple payment methods and instant settlement.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800'
  }
];

const testimonials = [
  {
    name: 'Mike\'s Auto Repair',
    location: 'San Francisco, CA',
    quote: 'Since joining Autofix, we\'ve seen a 40% increase in new customers. The platform makes it so easy to manage jobs and communicate with customers.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1696841750205-1aab62d90bef?w=400'
  },
  {
    name: 'Elite Motors',
    location: 'Austin, TX',
    quote: 'The digital workflow has cut our administrative time in half. We can focus on quality repairs while Autofix handles the rest.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400'
  },
  {
    name: 'Precision Auto Care',
    location: 'Seattle, WA',
    quote: 'Our customers love the transparency. Real-time updates and photo documentation have significantly improved our review ratings.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400'
  }
];

export default function WorkshopsPage() {
  const { navigate } = React.useContext(NavigationContext);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white py-6 border-b border-slate-900">
        <div className="container mx-auto px-6">
          <button 
            onClick={() => navigate('home')}
            className="text-2xl hover:text-green-400 transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-black via-slate-950 to-black text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-green-500/10 border border-green-400/30 rounded-full mb-6">
                For Professional Workshops
              </div>
              <h1 className="text-5xl lg:text-6xl mb-6">
                Grow Your Workshop with <span className="text-green-400">Autofix</span>
              </h1>
              <p className="text-xl text-slate-300 mb-8">
                Join 200+ professional workshops using Autofix to streamline operations, attract more customers, and increase revenue.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-green-500 text-black rounded-xl hover:bg-green-600 transition-all">
                  Start Free Trial
                </button>
                <button className="px-8 py-4 bg-white/10 border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all">
                  Schedule Demo
                </button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1696841750205-1aab62d90bef?w=1080"
                alt="Professional Workshop"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-5xl text-green-500 mb-2">200+</div>
              <div className="text-slate-600">Partner Workshops</div>
            </div>
            <div className="text-center">
              <div className="text-5xl text-green-500 mb-2">5,000+</div>
              <div className="text-slate-600">Active Customers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl text-green-500 mb-2">15k+</div>
              <div className="text-slate-600">Jobs Completed</div>
            </div>
            <div className="text-center">
              <div className="text-5xl text-green-500 mb-2">40%</div>
              <div className="text-slate-600">Avg. Revenue Increase</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-slate-900 mb-4">
              Why Workshops Choose Autofix
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Everything you need to run a modern, efficient workshop and delight your customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl hover:bg-white transition-all border border-transparent hover:border-green-400"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-slate-900 mb-4">
              Powerful Features for Your Workshop
            </h2>
          </div>

          <div className="max-w-6xl mx-auto space-y-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'md:grid-flow-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                  <h3 className="text-3xl text-slate-900 mb-4">{feature.title}</h3>
                  <p className="text-xl text-slate-600">{feature.description}</p>
                </div>
                <div className={index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}>
                  <img 
                    src={feature.image}
                    alt={feature.title}
                    className="rounded-2xl shadow-xl"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works for Workshops */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-slate-900 mb-4">
              How It Works for Workshops
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: 1, title: 'Sign Up', desc: 'Create your workshop profile in minutes' },
              { step: 2, title: 'Get Verified', desc: 'Quick verification process for quality assurance' },
              { step: 3, title: 'Receive Jobs', desc: 'Start receiving job requests from customers' },
              { step: 4, title: 'Grow Business', desc: 'Build reputation and increase revenue' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-500 text-black rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl mb-4">
              Success Stories from Our Partners
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-slate-900 rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-green-400 text-green-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-white">{testimonial.name}</div>
                    <div className="text-slate-400 text-sm">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-black via-slate-950 to-green-950">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl text-white mb-6">
            Ready to Transform Your Workshop?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join Autofix today and start growing your business with modern tools and a network of eager customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-green-500 text-black rounded-xl hover:bg-green-600 transition-all shadow-2xl">
              Start Free Trial
            </button>
            <button className="px-10 py-5 bg-white/10 border-2 border-white/30 text-white rounded-xl hover:bg-white/20 transition-all">
              Talk to Sales
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}