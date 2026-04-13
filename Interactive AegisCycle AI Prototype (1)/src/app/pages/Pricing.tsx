import { Check, X } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { motion } from 'motion/react';
import { Link } from 'react-router';

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '$299',
      period: '/month',
      description: 'Perfect for small teams getting started with secure SDLC',
      features: [
        { name: 'Up to 5 projects', included: true },
        { name: 'Basic requirement analysis', included: true },
        { name: 'STRIDE threat modeling', included: true },
        { name: 'Risk scoring & reports', included: true },
        { name: 'Email support', included: true },
        { name: 'Community access', included: true },
        { name: 'Advanced AI analysis', included: false },
        { name: 'Custom compliance rules', included: false },
        { name: 'API access', included: false },
        { name: 'Dedicated support', included: false }
      ],
      highlighted: false
    },
    {
      name: 'Business',
      price: '$899',
      period: '/month',
      description: 'Ideal for growing organizations with multiple teams',
      features: [
        { name: 'Unlimited projects', included: true },
        { name: 'Advanced requirement analysis', included: true },
        { name: 'STRIDE + custom threat models', included: true },
        { name: 'Advanced risk scoring', included: true },
        { name: 'Priority email & chat support', included: true },
        { name: 'Team collaboration tools', included: true },
        { name: 'Advanced AI analysis', included: true },
        { name: 'Custom compliance rules', included: true },
        { name: 'API access', included: true },
        { name: 'Dedicated support', included: false }
      ],
      highlighted: true,
      badge: 'Most Popular'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large enterprises with complex security requirements',
      features: [
        { name: 'Unlimited projects & users', included: true },
        { name: 'Enterprise requirement analysis', included: true },
        { name: 'Custom threat modeling frameworks', included: true },
        { name: 'Real-time risk intelligence', included: true },
        { name: '24/7 dedicated support', included: true },
        { name: 'Advanced team management', included: true },
        { name: 'Custom AI model training', included: true },
        { name: 'Custom compliance frameworks', included: true },
        { name: 'Full API & webhook access', included: true },
        { name: 'Dedicated CSM & onboarding', included: true }
      ],
      highlighted: false
    }
  ];

  const comparisonFeatures = [
    {
      category: 'Core Features',
      features: [
        { name: 'Projects', starter: '5', business: 'Unlimited', enterprise: 'Unlimited' },
        { name: 'Users', starter: '3', business: '25', enterprise: 'Unlimited' },
        { name: 'AI Analysis', starter: 'Basic', business: 'Advanced', enterprise: 'Custom' },
        { name: 'Threat Modeling', starter: 'STRIDE', business: 'STRIDE + Custom', enterprise: 'Full Custom' }
      ]
    },
    {
      category: 'Compliance',
      features: [
        { name: 'ISO 27001', starter: true, business: true, enterprise: true },
        { name: 'OWASP', starter: true, business: true, enterprise: true },
        { name: 'PCI-DSS', starter: false, business: true, enterprise: true },
        { name: 'HIPAA', starter: false, business: true, enterprise: true },
        { name: 'Custom Frameworks', starter: false, business: false, enterprise: true }
      ]
    },
    {
      category: 'Support',
      features: [
        { name: 'Response Time', starter: '48h', business: '24h', enterprise: '4h' },
        { name: 'Channels', starter: 'Email', business: 'Email + Chat', enterprise: '24/7 Phone + Email + Chat' },
        { name: 'Dedicated CSM', starter: false, business: false, enterprise: true },
        { name: 'Training & Onboarding', starter: false, business: true, enterprise: true }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#050F22] py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Simple, Transparent{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B3B3] to-[#00D4D4]">
              Pricing
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Choose the plan that fits your organization's security needs
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className={`p-8 h-full flex flex-col ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-[#00B3B3]/10 to-[#0A1F44]/10 border-[#00B3B3]/60 shadow-lg shadow-[#00B3B3]/20'
                  : 'bg-white/5 backdrop-blur-sm border-[#00B3B3]/20'
              }`}>
                {plan.badge && (
                  <Badge className="w-fit mb-4 bg-[#00B3B3] text-white border-0">
                    {plan.badge}
                  </Badge>
                )}
                
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                
                <div className="flex-1 mb-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                        )}
                        <span className={feature.included ? 'text-gray-300' : 'text-gray-600'}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button
                  asChild
                  className={plan.highlighted
                    ? 'bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 hover:from-[#00B3B3]/90 hover:to-[#00B3B3]/70 text-white border-0 w-full'
                    : 'bg-white/5 hover:bg-[#00B3B3]/20 border border-[#00B3B3]/30 text-white w-full'
                  }
                >
                  <Link to="/contact">
                    {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                  </Link>
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">Feature Comparison</h2>
          
          <Card className="p-8 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 overflow-x-auto">
            {comparisonFeatures.map((category, catIndex) => (
              <div key={catIndex} className={catIndex > 0 ? 'mt-8' : ''}>
                <h3 className="text-xl font-semibold text-[#00B3B3] mb-4">{category.category}</h3>
                <div className="space-y-3">
                  {category.features.map((feature, featIndex) => (
                    <div
                      key={featIndex}
                      className="grid grid-cols-4 gap-4 items-center p-3 rounded-lg bg-white/5 border border-[#00B3B3]/10"
                    >
                      <div className="text-white font-medium">{feature.name}</div>
                      <div className="text-center">
                        {typeof feature.starter === 'boolean' ? (
                          feature.starter ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-600 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-300">{feature.starter}</span>
                        )}
                      </div>
                      <div className="text-center">
                        {typeof feature.business === 'boolean' ? (
                          feature.business ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-600 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-300">{feature.business}</span>
                        )}
                      </div>
                      <div className="text-center">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-600 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-300">{feature.enterprise}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Card>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Need Help Choosing?</h2>
          <p className="text-gray-400 mb-6">
            Our team is here to help you find the perfect plan for your organization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
            >
              <Link to="/contact">Contact Sales</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
            >
              <Link to="/faq">View FAQ</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
