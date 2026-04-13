import { Link } from 'react-router';
import { Shield, Lock, Brain, ArrowRight, CheckCircle2, Star, Zap, Target, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { motion } from 'motion/react';

export default function Landing() {
  const features = [
    {
      icon: Shield,
      title: 'Requirement Analysis',
      description: 'AI-powered security requirement detection and compliance checking for early-phase protection.'
    },
    {
      icon: Lock,
      title: 'Secure Design',
      description: 'STRIDE-based threat modeling with architecture analysis and automated risk assessment.'
    },
    {
      icon: Brain,
      title: 'Risk Intelligence',
      description: 'Real-time security validation, weakness detection, and control recommendations.'
    }
  ];

  const howItWorks = [
    {
      phase: 'Phase 1',
      title: 'Requirement Analysis',
      description: 'Define security requirements with AI assistance. Get instant compliance checks and missing requirement detection.',
      icon: Target
    },
    {
      phase: 'Phase 2',
      title: 'Secure Design & Threat Modeling',
      description: 'Upload architecture diagrams, classify components, and receive STRIDE-based threat analysis with mitigation strategies.',
      icon: Shield
    },
    {
      phase: 'Phase 3',
      title: 'Early Security Validation',
      description: 'Pre-development validation with design weakness detection and comprehensive risk dashboard.',
      icon: Zap
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CISO, TechCorp',
      company: 'Fortune 500',
      content: 'AegisCycle AI transformed our SDLC. Security issues are now caught in requirements phase, saving us millions.',
      rating: 5
    },
    {
      name: 'Michael Rodriguez',
      role: 'Security Architect',
      company: 'FinanceSecure',
      content: 'The STRIDE-based threat modeling is exceptional. Our development team now has security insights from day one.',
      rating: 5
    },
    {
      name: 'Emily Watson',
      role: 'VP Engineering',
      company: 'HealthTech Solutions',
      content: 'Compliance requirements automated, risk scores in real-time. This platform is a game-changer for enterprise security.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#050F22]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwQjNCMyIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00B3B3]/10 border border-[#00B3B3]/30 mb-6">
              <Zap className="w-4 h-4 text-[#00B3B3]" />
              <span className="text-sm text-[#00B3B3]">AI-Powered Security Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              AI-Powered Secure SDLC for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B3B3] to-[#00D4D4]">
                Enterprise Systems
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Integrate security from the earliest phases of development. Detect threats, assess risks, and ensure compliance before writing a single line of code.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild
                size="lg"
                className="bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 hover:from-[#00B3B3]/90 hover:to-[#00B3B3]/70 text-white border-0 text-lg px-8"
              >
                <Link to="/dashboard">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10 text-lg px-8"
              >
                <Link to="/features">
                  View Demo
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Comprehensive Security Integration</h2>
            <p className="text-gray-400 text-lg">Three powerful phases to secure your entire SDLC</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 hover:border-[#00B3B3]/40 transition-all hover:shadow-lg hover:shadow-[#00B3B3]/10">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">Security integration in three simple phases</p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            {howItWorks.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex flex-col md:flex-row gap-6 mb-8 last:mb-0"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center">
                    <phase.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                <Card className="flex-1 p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <div className="text-[#00B3B3] text-sm font-semibold mb-1">{phase.phase}</div>
                  <h3 className="text-2xl font-semibold text-white mb-2">{phase.title}</h3>
                  <p className="text-gray-400">{phase.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Trusted by Security Leaders</h2>
            <p className="text-gray-400 text-lg">See what our customers say about AegisCycle AI</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#00B3B3] text-[#00B3B3]" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.role}</div>
                      <div className="text-xs text-[#00B3B3]">{testimonial.company}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#00B3B3]/10 to-[#0A1F44]/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Secure Your SDLC?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of enterprises protecting their software from day one with AI-powered security integration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 hover:from-[#00B3B3]/90 hover:to-[#00B3B3]/70 text-white border-0 text-lg px-8"
            >
              <Link to="/dashboard">
                Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10 text-lg px-8"
            >
              <Link to="/contact">
                Contact Sales
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
