import React from 'react';
import { 
  Car, 
  FileText, 
  TrendingUp,
  UserPlus,
  Search,
  MessageCircle,
  CheckCircle,
  CreditCard,
  Star
} from 'lucide-react';
import { Footer } from '../components/Footer';
import { NavigationContext } from '../App';

const detailedSteps = [
  {
    step: 1,
    icon: UserPlus,
    title: 'Create Your Account',
    description: 'Sign up in seconds with just your email. No credit card required.',
    details: [
      'Quick 2-minute registration',
      'Email verification',
      'Set up your profile',
      'Completely free to start'
    ],
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800'
  },
  {
    step: 2,
    icon: Car,
    title: 'Add Your Vehicle',
    description: 'Enter basic vehicle information to create your digital vehicle profile.',
    details: [
      'Add make, model, and year',
      'Upload vehicle photos',
      'Enter VIN (optional)',
      'Add multiple vehicles'
    ],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'
  },
  {
    step: 3,
    icon: FileText,
    title: 'Submit Your Problem',
    description: 'Describe the issue with photos, videos, and detailed descriptions.',
    details: [
      'Describe the problem',
      'Upload photos and videos',
      'Add relevant details',
      'Specify urgency level'
    ],
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800'
  },
  {
    step: 4,
    icon: Search,
    title: 'Get Matched with Workshops',
    description: 'Our system finds the best workshops for your specific repair needs.',
    details: [
      'Automatic workshop matching',
      'View ratings and reviews',
      'Compare prices',
      'Check availability'
    ],
    image: 'https://images.unsplash.com/photo-1696841750205-1aab62d90bef?w=800'
  },
  {
    step: 5,
    icon: MessageCircle,
    title: 'Review & Accept Quote',
    description: 'Receive transparent quotes from workshops and choose the best option.',
    details: [
      'Detailed cost breakdown',
      'No hidden fees',
      'Direct workshop chat',
      'Ask questions before committing'
    ],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800'
  },
  {
    step: 6,
    icon: TrendingUp,
    title: 'Track Repair Progress',
    description: 'Monitor every step with real-time updates and notifications.',
    details: [
      'Live status updates',
      'Photo documentation',
      'Estimated completion time',
      'Push notifications'
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800'
  },
  {
    step: 7,
    icon: CheckCircle,
    title: 'Approve Completion',
    description: 'Review the completed work and approve before final payment.',
    details: [
      'Before/after photos',
      'Work completed checklist',
      'Quality inspection',
      'Approve or request changes'
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800'
  },
  {
    step: 8,
    icon: CreditCard,
    title: 'Secure Payment',
    description: 'Pay securely through the platform with multiple payment options.',
    details: [
      'Multiple payment methods',
      'Secure transactions',
      'Digital receipts',
      'Payment protection'
    ],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800'
  },
  {
    step: 9,
    icon: Star,
    title: 'Rate & Review',
    description: 'Share your experience to help other vehicle owners make informed decisions.',
    details: [
      'Rate the workshop',
      'Write detailed reviews',
      'Upload photos',
      'Help the community'
    ],
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800'
  }
];

export default function HowItWorksPage() {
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
        <div className="container mx-auto px-6 text-center">
          <div className="inline-block px-4 py-2 bg-green-500/10 border border-green-400/30 rounded-full mb-6">
            Step-by-Step Guide
          </div>
          <h1 className="text-5xl lg:text-6xl mb-6">
            How <span className="text-green-400">Autofix</span> Works
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            From submission to completion, here's exactly how Autofix makes vehicle repairs transparent, efficient, and hassle-free.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            {detailedSteps.map((item, index) => (
              <div 
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 mb-20 last:mb-0 ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Line */}
                {index < detailedSteps.length - 1 && (
                  <div className="hidden md:block absolute left-1/2 top-20 w-0.5 h-full bg-gradient-to-b from-green-400 to-transparent -ml-px"></div>
                )}

                {/* Content */}
                <div className="flex-1">
                  <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-green-500 text-black rounded-xl flex items-center justify-center shrink-0">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm text-green-600">Step {item.step}</div>
                        <h3 className="text-2xl text-slate-900">{item.title}</h3>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 mb-6">
                      {item.description}
                    </p>

                    <ul className="space-y-2">
                      {item.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-700">
                          <span className="text-green-500 mt-1">✓</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Step Number Circle */}
                <div className="hidden md:flex items-start justify-center shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg z-10">
                    {item.step}
                  </div>
                </div>

                {/* Visual */}
                <div className="flex-1">
                  <div className="rounded-2xl overflow-hidden shadow-lg h-64 bg-slate-200">
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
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
            Ready to Get Started?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join Autofix today and experience the future of vehicle service.
          </p>
          <button className="px-10 py-5 bg-green-500 text-black rounded-xl hover:bg-green-600 transition-all shadow-2xl">
            Create Free Account
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}