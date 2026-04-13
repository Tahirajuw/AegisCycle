import { useState } from 'react';
import { Mail, MapPin, Phone, Send, MessageSquare } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { motion } from 'motion/react';
import { toast } from 'sonner';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 1500);
  };

  const handleDemoRequest = () => {
    toast.success('Demo request received! Our team will contact you within 24 hours.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#050F22] py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Get in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B3B3] to-[#00D4D4]">
              Touch
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Have questions about AegisCycle AI? Our team is here to help you secure your SDLC.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-white mb-2">Full Name *</Label>
                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="bg-white/5 border-[#00B3B3]/20 text-white"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2">Email Address *</Label>
                      <Input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="bg-white/5 border-[#00B3B3]/20 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-white mb-2">Company</Label>
                    <Input
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Your Company Name"
                      className="bg-white/5 border-[#00B3B3]/20 text-white"
                    />
                  </div>

                  <div>
                    <Label className="text-white mb-2">Message *</Label>
                    <Textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your security needs..."
                      rows={6}
                      className="bg-white/5 border-[#00B3B3]/20 text-white"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 hover:from-[#00B3B3]/90 hover:to-[#00B3B3]/70 text-white border-0"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <h3 className="text-xl font-semibold text-white mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#00B3B3]/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-[#00B3B3]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Email</div>
                      <div className="text-white">contact@aegiscycle.ai</div>
                      <div className="text-white">sales@aegiscycle.ai</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#00B3B3]/20 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-[#00B3B3]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Phone</div>
                      <div className="text-white">+1 (555) 123-4567</div>
                      <div className="text-white">+1 (555) 987-6543</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#00B3B3]/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[#00B3B3]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Office</div>
                      <div className="text-white">
                        123 Security Boulevard<br />
                        San Francisco, CA 94105<br />
                        United States
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <h3 className="text-xl font-semibold text-white mb-4">Request a Demo</h3>
                <p className="text-gray-400 mb-4">
                  See AegisCycle AI in action. Schedule a personalized demo with our security experts.
                </p>
                <Button
                  onClick={handleDemoRequest}
                  className="w-full bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Schedule Demo
                </Button>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <h3 className="text-xl font-semibold text-white mb-4">Office Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Monday - Friday</span>
                    <span className="text-white">9:00 AM - 6:00 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Saturday</span>
                    <span className="text-white">10:00 AM - 2:00 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Sunday</span>
                    <span className="text-white">Closed</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 max-w-6xl mx-auto"
        >
          <Card className="p-8 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
            <div className="h-96 bg-gradient-to-br from-[#00B3B3]/10 to-[#0A1F44]/10 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-[#00B3B3] mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-white mb-2">Visit Our Office</h3>
                <p className="text-gray-400">123 Security Boulevard, San Francisco, CA 94105</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
