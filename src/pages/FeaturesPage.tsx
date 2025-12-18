import React from 'react';
import { 
  MessageSquare, 
  Activity, 
  DollarSign, 
  FileCheck, 
  Network,
  Bell,
  Shield,
  Calendar,
  Camera,
  Smartphone,
  BarChart3,
  Lock
} from 'lucide-react';
import { Footer } from '../components/Footer';
import { NavigationContext } from '../App';

const features = [
  {
    icon: MessageSquare,
    title: 'Online Problem Submission',
    description: 'Submit vehicle issues anytime, anywhere with detailed descriptions, photos, and videos. No need to visit the workshop in person.',
    benefits: [
      'Upload multiple photos and videos',
      'Detailed problem descriptions',
      'Instant workshop matching',
      'Available 24/7'
    ]
  },
  {
    icon: Activity,
    title: 'Real-Time Repair Tracking',
    description: 'Monitor your vehicle\'s repair progress with live updates at every stage of the service process.',
    benefits: [
      'Live status updates',
      'Step-by-step progress tracking',
      'Estimated completion times',
      'Direct workshop communication'
    ]
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'Get clear, itemized cost breakdowns before any work begins. No hidden fees or surprise charges.',
    benefits: [
      'Detailed cost estimates',
      'Parts and labor breakdown',
      'Compare workshop prices',
      'No hidden charges'
    ]
  },
  {
    icon: FileCheck,
    title: 'Digital Service History',
    description: 'All your service records, invoices, and receipts stored securely in one digital location.',
    benefits: [
      'Complete repair history',
      'Digital invoices and receipts',
      'Maintenance reminders',
      'Export and share records'
    ]
  },
  {
    icon: Network,
    title: 'Professional Workshop Network',
    description: 'Access to verified, professional workshops with ratings, reviews, and specializations.',
    benefits: [
      'Verified professional workshops',
      'Customer reviews and ratings',
      'Specialized service providers',
      'Quality guaranteed'
    ]
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Stay informed with instant notifications about your vehicle\'s service status and important updates.',
    benefits: [
      'Push notifications',
      'Email updates',
      'SMS alerts',
      'Customizable preferences'
    ]
  },
  {
    icon: Shield,
    title: 'Warranty Management',
    description: 'Track and manage all your vehicle warranties in one place with automatic expiration alerts.',
    benefits: [
      'Warranty tracking',
      'Expiration reminders',
      'Digital warranty documents',
      'Coverage details'
    ]
  },
  {
    icon: Calendar,
    title: 'Appointment Scheduling',
    description: 'Book service appointments online with flexible scheduling and automatic reminders.',
    benefits: [
      'Online booking',
      'Flexible time slots',
      'Calendar integration',
      'Automatic reminders'
    ]
  },
  {
    icon: Camera,
    title: 'Photo Documentation',
    description: 'Workshops provide photo documentation of issues and completed repairs for full transparency.',
    benefits: [
      'Before/after photos',
      'Detailed documentation',
      'Visual proof of work',
      'Secure photo storage'
    ]
  },
  {
    icon: Smartphone,
    title: 'Mobile App Access',
    description: 'Full-featured mobile app for iOS and Android to manage your vehicle service on the go.',
    benefits: [
      'iOS and Android apps',
      'All desktop features',
      'Offline access',
      'Sync across devices'
    ]
  },
  {
    icon: BarChart3,
    title: 'Cost Analytics',
    description: 'Understand your vehicle maintenance costs with detailed analytics and insights.',
    benefits: [
      'Spending breakdowns',
      'Cost trends over time',
      'Budget planning tools',
      'Export reports'
    ]
  },
  {
    icon: Lock,
    title: 'Secure Data Storage',
    description: 'Your data is encrypted and stored securely with industry-standard security protocols.',
    benefits: [
      'End-to-end encryption',
      'Secure cloud storage',
      'Privacy protection',
      'GDPR compliant'
    ]
  }
];

export default function FeaturesPage() {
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
            Complete Feature Set
          </div>
          <h1 className="text-5xl lg:text-6xl mb-6">
            Everything You Need to Manage <span className="text-green-400">Vehicle Service</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Autofix provides a comprehensive suite of features designed to make vehicle maintenance transparent, efficient, and stress-free.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-xl hover:border-green-400 transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl text-slate-900 mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-slate-600 mb-6">
                  {feature.description}
                </p>

                <ul className="space-y-2">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-black via-slate-950 to-green-950">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl text-white mb-6">
            Ready to Experience All These Features?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of vehicle owners who trust Autofix for their service needs.
          </p>
          <button className="px-10 py-5 bg-green-500 text-black rounded-xl hover:bg-green-600 transition-all shadow-2xl">
            Get Started Free
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}