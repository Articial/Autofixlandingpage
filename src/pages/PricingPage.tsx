import React from 'react';
import { Check, X } from 'lucide-react';
import { Footer } from '../components/Footer';
import { NavigationContext } from '../App';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for individual vehicle owners',
    popular: false,
    features: [
      { text: '1 vehicle', included: true },
      { text: 'Online problem submission', included: true },
      { text: 'Real-time repair tracking', included: true },
      { text: 'Basic service history', included: true },
      { text: 'Workshop reviews & ratings', included: true },
      { text: 'Email notifications', included: true },
      { text: 'Multiple vehicles', included: false },
      { text: 'Priority support', included: false },
      { text: 'Advanced analytics', included: false },
      { text: 'API access', included: false }
    ]
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: 'per month',
    description: 'For vehicle enthusiasts with multiple cars',
    popular: true,
    features: [
      { text: 'Up to 5 vehicles', included: true },
      { text: 'Online problem submission', included: true },
      { text: 'Real-time repair tracking', included: true },
      { text: 'Complete service history', included: true },
      { text: 'Workshop reviews & ratings', included: true },
      { text: 'Email & SMS notifications', included: true },
      { text: 'Maintenance reminders', included: true },
      { text: 'Cost analytics & reports', included: true },
      { text: 'Priority support', included: true },
      { text: 'API access', included: false }
    ]
  },
  {
    name: 'Business',
    price: '$49.99',
    period: 'per month',
    description: 'For fleet managers and businesses',
    popular: false,
    features: [
      { text: 'Unlimited vehicles', included: true },
      { text: 'Online problem submission', included: true },
      { text: 'Real-time repair tracking', included: true },
      { text: 'Complete service history', included: true },
      { text: 'Workshop reviews & ratings', included: true },
      { text: 'Email & SMS notifications', included: true },
      { text: 'Maintenance reminders', included: true },
      { text: 'Advanced analytics & reports', included: true },
      { text: 'Priority support', included: true },
      { text: 'API access', included: true }
    ]
  }
];

const workshopPlans = [
  {
    name: 'Starter',
    price: '$99',
    period: 'per month',
    description: 'For small independent workshops',
    features: [
      'Up to 50 jobs per month',
      'Customer management',
      'Job tracking system',
      'Photo documentation',
      'Basic analytics',
      '5% platform fee'
    ]
  },
  {
    name: 'Professional',
    price: '$199',
    period: 'per month',
    description: 'For established workshops',
    features: [
      'Up to 200 jobs per month',
      'Advanced customer management',
      'Full job tracking system',
      'Photo & video documentation',
      'Advanced analytics & insights',
      '3% platform fee',
      'Priority listing',
      'Marketing tools'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    description: 'For large workshop chains',
    features: [
      'Unlimited jobs',
      'Multi-location management',
      'Custom integrations',
      'Dedicated account manager',
      'White-label options',
      'Custom pricing',
      'API access',
      'Priority support'
    ]
  }
];

export default function PricingPage() {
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
            Simple, Transparent Pricing
          </div>
          <h1 className="text-5xl lg:text-6xl mb-6">
            Choose Your <span className="text-green-400">Perfect Plan</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Whether you're an individual vehicle owner or managing a fleet, we have a plan that fits your needs.
          </p>
        </div>
      </section>

      {/* Vehicle Owner Plans */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-slate-900 mb-4">For Vehicle Owners</h2>
            <p className="text-xl text-slate-600">Start free, upgrade when you need more</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <div 
                key={index}
                className={`relative rounded-2xl p-8 ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-green-500 to-green-600 text-white shadow-2xl scale-105' 
                    : 'bg-slate-50 border border-slate-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-white text-sm rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className={`text-2xl mb-2 ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                    {plan.name}
                  </h3>
                  <div className="mb-2">
                    <span className={`text-5xl ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                      {plan.price}
                    </span>
                    <span className={`text-lg ${plan.popular ? 'text-green-100' : 'text-slate-600'}`}>
                      /{plan.period}
                    </span>
                  </div>
                  <p className={plan.popular ? 'text-green-100' : 'text-slate-600'}>
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className={`w-5 h-5 mt-0.5 shrink-0 ${plan.popular ? 'text-white' : 'text-green-500'}`} />
                      ) : (
                        <X className={`w-5 h-5 mt-0.5 shrink-0 ${plan.popular ? 'text-green-200' : 'text-slate-300'}`} />
                      )}
                      <span className={feature.included ? '' : 'text-slate-400'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-4 rounded-xl transition-all ${
                    plan.popular 
                      ? 'bg-black text-white hover:bg-slate-900' 
                      : 'bg-green-500 text-black hover:bg-green-600'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Plans */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-slate-900 mb-4">For Workshops</h2>
            <p className="text-xl text-slate-600">Grow your business with Autofix</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {workshopPlans.map((plan, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl hover:border-green-400 transition-all"
              >
                <h3 className="text-2xl text-slate-900 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-2">
                  <span className="text-5xl text-slate-900">
                    {plan.price}
                  </span>
                  {plan.period !== 'contact us' && (
                    <span className="text-lg text-slate-600">
                      /{plan.period}
                    </span>
                  )}
                </div>
                <p className="text-slate-600 mb-6">
                  {plan.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <Check className="w-5 h-5 mt-0.5 text-green-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full py-4 bg-green-500 text-black rounded-xl hover:bg-green-600 transition-all">
                  {plan.price === 'Custom' ? 'Contact Sales' : 'Start Trial'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl text-slate-900 text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-xl text-slate-900 mb-2">Can I switch plans anytime?</h3>
                <p className="text-slate-600">Yes! You can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately.</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-xl text-slate-900 mb-2">Is there a free trial?</h3>
                <p className="text-slate-600">The Free plan is available forever with no credit card required. Pro and Business plans offer a 14-day free trial.</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-xl text-slate-900 mb-2">What payment methods do you accept?</h3>
                <p className="text-slate-600">We accept all major credit cards, PayPal, and bank transfers for Business plans.</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-xl text-slate-900 mb-2">Do workshop fees come from my payment?</h3>
                <p className="text-slate-600">No. Your subscription fee is separate from workshop service fees. You pay workshops directly through the platform.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-black via-slate-950 to-green-950">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl text-white mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Our team is here to help you find the perfect plan for your needs.
          </p>
          <button className="px-10 py-5 bg-green-500 text-black rounded-xl hover:bg-green-600 transition-all shadow-2xl">
            Contact Sales
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}