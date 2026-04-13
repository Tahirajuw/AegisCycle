import { Shield, Target, Users, Zap, Award, Globe } from 'lucide-react';
import { Card } from '../components/ui/card';
import { motion } from 'motion/react';

export default function About() {
  const team = [
    { name: 'Dr. Sarah Mitchell', role: 'CEO & Co-Founder', expertise: 'Cybersecurity Research' },
    { name: 'James Chen', role: 'CTO & Co-Founder', expertise: 'AI/ML Engineering' },
    { name: 'Maria Rodriguez', role: 'VP Security', expertise: 'Enterprise Security' },
    { name: 'David Kumar', role: 'Head of AI', expertise: 'Threat Intelligence' }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'We believe security should never be an afterthought. Our platform integrates protection from the very first requirement.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Leveraging cutting-edge AI to revolutionize how enterprises approach secure software development.'
    },
    {
      icon: Users,
      title: 'Customer Success',
      description: 'Your security is our mission. We partner with teams to ensure comprehensive SDLC protection.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to the highest standards in security automation, threat detection, and compliance.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#050F22]">
      {/* Hero */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00B3B3]/10 border border-[#00B3B3]/30 mb-6">
              <Globe className="w-4 h-4 text-[#00B3B3]" />
              <span className="text-sm text-[#00B3B3]">About AegisCycle AI</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Building the Future of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B3B3] to-[#00D4D4]">
                Secure Development
              </span>
            </h1>
            
            <p className="text-xl text-gray-300">
              We're on a mission to eliminate security vulnerabilities before they're coded, 
              empowering enterprises to build secure software from day one.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 h-full">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
                <p className="text-gray-300 leading-relaxed">
                  To become the global standard for secure software development lifecycle management, 
                  where every enterprise application is built with security intelligence from conception to deployment.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 h-full">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
                <p className="text-gray-300 leading-relaxed">
                  Empower development teams with AI-powered security insights during requirements and design phases, 
                  preventing vulnerabilities before they enter production and reducing security costs by up to 90%.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6 text-center">The Critical Problem</h2>
              
              <Card className="p-8 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 mb-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold text-[#00B3B3] mb-3">
                      Security is Too Late in Traditional SDLC
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      Most organizations only address security during testing or production, when fixing vulnerabilities 
                      costs 30-100x more than catching them in requirements or design phases. This reactive approach 
                      leads to costly breaches, delayed releases, and compliance failures.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6">
                    <div className="text-center p-4 bg-[#00B3B3]/10 rounded-lg border border-[#00B3B3]/20">
                      <div className="text-3xl font-bold text-[#00B3B3] mb-2">$4.5M</div>
                      <div className="text-sm text-gray-400">Average Data Breach Cost</div>
                    </div>
                    <div className="text-center p-4 bg-[#00B3B3]/10 rounded-lg border border-[#00B3B3]/20">
                      <div className="text-3xl font-bold text-[#00B3B3] mb-2">100x</div>
                      <div className="text-sm text-gray-400">Cost to Fix in Production</div>
                    </div>
                    <div className="text-center p-4 bg-[#00B3B3]/10 rounded-lg border border-[#00B3B3]/20">
                      <div className="text-3xl font-bold text-[#00B3B3] mb-2">60%</div>
                      <div className="text-sm text-gray-400">Bugs from Design Phase</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-[#00B3B3] mb-3">
                      The AegisCycle AI Solution
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-4">
                      Our platform shifts security left by integrating AI-powered threat detection, requirement analysis, 
                      and architecture validation before development begins. This proactive approach:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-gray-300">
                        <Shield className="w-5 h-5 text-[#00B3B3] mt-0.5 flex-shrink-0" />
                        <span>Identifies missing security requirements automatically using AI analysis</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-300">
                        <Shield className="w-5 h-5 text-[#00B3B3] mt-0.5 flex-shrink-0" />
                        <span>Performs STRIDE-based threat modeling on architecture designs</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-300">
                        <Shield className="w-5 h-5 text-[#00B3B3] mt-0.5 flex-shrink-0" />
                        <span>Validates compliance with ISO, OWASP, PCI-DSS, and HIPAA standards</span>
                      </li>
                      <li className="flex items-start gap-2 text-gray-300">
                        <Shield className="w-5 h-5 text-[#00B3B3] mt-0.5 flex-shrink-0" />
                        <span>Provides actionable mitigation strategies before code is written</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Our Core Values</h2>
            <p className="text-gray-400 text-lg">The principles that guide everything we do</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 hover:border-[#00B3B3]/40 transition-all h-full">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-gray-400 text-sm">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Leadership Team</h2>
            <p className="text-gray-400 text-lg">Experts in cybersecurity, AI, and enterprise software</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 hover:border-[#00B3B3]/40 transition-all text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                  <div className="text-[#00B3B3] text-sm mb-2">{member.role}</div>
                  <div className="text-gray-400 text-xs">{member.expertise}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
