import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { 
  Shield, LogOut, PlusCircle, FolderOpen, BarChart3, Activity, ChevronRight, 
  FileText, Layout, CheckCircle2, Brain, Upload, Download, AlertTriangle, 
  Lock, Database, Server, Globe, Smartphone, ArrowRight, Search, Filter,
  TrendingUp, TrendingDown, Users, Clock, Target, Zap, Eye, Edit, Trash2,
  Settings, Bell, Calendar, FileCode, BookOpen, GitBranch, Package, Code
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Checkbox } from '../components/ui/checkbox';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { toast } from 'sonner';
import logoImage from 'figma:asset/2c342cc0bccd2a1300f4385eb96898772fda95da.png';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { projects, addProject, updateProject, currentProjectId, setCurrentProjectId } = useApp();

  // UI State
  const [activeView, setActiveView] = useState<'overview' | 'projects' | 'analytics'>('overview');
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Create Project Dialog
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [newProjectPriority, setNewProjectPriority] = useState('medium');

  // Phase 1 State
  const [activePhase, setActivePhase] = useState<'requirement' | 'design' | 'development'>('requirement');
  const [authentication, setAuthentication] = useState(false);
  const [sensitiveData, setSensitiveData] = useState(false);
  const [encryption, setEncryption] = useState(false);
  const [compliance, setCompliance] = useState<string[]>([]);
  const [showPhase1Analysis, setShowPhase1Analysis] = useState(false);
  const [analyzingPhase1, setAnalyzingPhase1] = useState(false);
  
  // Phase Completion Tracking for Smart Risk Algorithm
  const [phase1Completed, setPhase1Completed] = useState(false);
  const [phase2Completed, setPhase2Completed] = useState(false);
  
  // File Upload State
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Phase 2 State
  const [architectureUploaded, setArchitectureUploaded] = useState(false);
  const [components, setComponents] = useState<Array<{ name: string; type: string }>>([]);
  const [showPhase2Analysis, setShowPhase2Analysis] = useState(false);
  const [analyzingPhase2, setAnalyzingPhase2] = useState(false);

  // Phase 3 State
  const [showPhase3Analysis, setShowPhase3Analysis] = useState(false);
  const [codeUploaded, setCodeUploaded] = useState(false);

  // Smart Risk Algorithm - Calculate Phase Weight Multiplier
  const calculateRiskMultiplier = (currentPhase: 'requirement' | 'design' | 'development') => {
    let multiplier = 1.0;
    let missingPhases: string[] = [];

    if (currentPhase === 'design' && !phase1Completed) {
      multiplier *= 1.3;
      missingPhases.push('Requirements Phase');
    }
    
    if (currentPhase === 'development') {
      if (!phase1Completed) {
        multiplier *= 1.3;
        missingPhases.push('Requirements Phase');
      }
      if (!phase2Completed) {
        multiplier *= 1.25;
        missingPhases.push('Design Phase');
      }
    }

    return { multiplier, missingPhases };
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleCreateProject = () => {
    if (newProjectName) {
      const newProject = {
        id: Date.now().toString(),
        name: newProjectName,
        description: newProjectDesc,
        currentPhase: 'requirement' as const,
        createdAt: new Date().toISOString().split('T')[0],
        assignedTo: 'Security Team',
        priority: newProjectPriority
      };
      addProject(newProject);
      setCurrentProjectId(newProject.id);
      setNewProjectName('');
      setNewProjectDesc('');
      setNewProjectPriority('medium');
      setShowCreateProject(false);
      toast.success('Project created successfully');
    }
  };

  const handlePhase1Analysis = () => {
    setAnalyzingPhase1(true);
    setTimeout(() => {
      setAnalyzingPhase1(false);
      setShowPhase1Analysis(true);
      setPhase1Completed(true);
      toast.success('AI Analysis Complete');
    }, 2000);
  };

  const completePhase1 = () => {
    if (currentProjectId) {
      updateProject(currentProjectId, { currentPhase: 'design' });
      setActivePhase('design');
      setPhase1Completed(true);
      toast.success('Phase 1 completed! Moving to Design Phase');
    }
  };

  const handleArchitectureUpload = () => {
    setArchitectureUploaded(true);
    setComponents([
      { name: 'User Authentication API', type: 'API' },
      { name: 'Payment Database', type: 'Database' },
      { name: 'Web Client', type: 'Client' },
      { name: 'Application Server', type: 'Server' },
      { name: 'Cache Layer', type: 'Server' },
      { name: 'Message Queue', type: 'Server' }
    ]);
    toast.success('Architecture uploaded successfully');
  };

  const handlePhase2Analysis = () => {
    setAnalyzingPhase2(true);
    setTimeout(() => {
      setAnalyzingPhase2(false);
      setShowPhase2Analysis(true);
      setPhase2Completed(true);
      toast.success('STRIDE Analysis Complete');
    }, 2000);
  };

  const completePhase2 = () => {
    if (currentProjectId) {
      updateProject(currentProjectId, { currentPhase: 'development' });
      setActivePhase('development');
      setPhase2Completed(true);
      toast.success('Phase 2 completed! Moving to Development Phase');
    }
  };

  const handleCodeUpload = () => {
    setCodeUploaded(true);
    setShowPhase3Analysis(true);
    toast.success('Code uploaded for validation');
  };

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setIsUploading(true);
    setUploadProgress(0);
    setUploadSuccess(false);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setUploadSuccess(true);
          toast.success(`${file.name} uploaded successfully`);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const complianceOptions = ['ISO 27001', 'OWASP Top 10', 'PCI-DSS', 'HIPAA', 'GDPR', 'SOC 2'];

  // Calculate adjusted risk scores with smart algorithm
  const getAdjustedRiskScore = (baseScore: number, phase: 'requirement' | 'design' | 'development') => {
    const { multiplier } = calculateRiskMultiplier(phase);
    const adjustedScore = Math.min(100, Math.round(baseScore * multiplier));
    return {
      baseScore,
      adjustedScore,
      multiplier,
      isAdjusted: multiplier > 1.0
    };
  };

  // Mock Data
  const overviewStats = [
    { label: 'Total Projects', value: projects.length, change: '+12%', trend: 'up', icon: FolderOpen, color: 'from-blue-500 to-blue-600' },
    { label: 'Active Threats', value: '24', change: '-8%', trend: 'down', icon: AlertTriangle, color: 'from-red-500 to-red-600' },
    { label: 'Avg Risk Score', value: '72', change: '-5%', trend: 'down', icon: BarChart3, color: 'from-[#00B3B3] to-[#00D4D4]' },
    { label: 'Completion Rate', value: '68%', change: '+15%', trend: 'up', icon: Target, color: 'from-green-500 to-green-600' }
  ];

  const riskTrendData = [
    { month: 'Jan', critical: 12, high: 24, medium: 45, low: 30 },
    { month: 'Feb', critical: 15, high: 28, medium: 42, low: 28 },
    { month: 'Mar', critical: 10, high: 22, medium: 48, low: 32 },
    { month: 'Apr', critical: 8, high: 18, medium: 50, low: 35 },
    { month: 'May', critical: 6, high: 15, medium: 52, low: 38 },
    { month: 'Jun', critical: 4, high: 12, medium: 55, low: 42 }
  ];

  const threatDistribution = [
    { name: 'Spoofing', value: 18, color: '#EF4444' },
    { name: 'Tampering', value: 24, color: '#F59E0B' },
    { name: 'Repudiation', value: 15, color: '#10B981' },
    { name: 'Info Disclosure', value: 28, color: '#3B82F6' },
    { name: 'DoS', value: 10, color: '#8B5CF6' },
    { name: 'Elevation', value: 20, color: '#EC4899' }
  ];

  const complianceScores = [
    { framework: 'ISO 27001', score: 92 },
    { framework: 'OWASP', score: 88 },
    { framework: 'PCI-DSS', score: 85 },
    { framework: 'HIPAA', score: 90 },
    { framework: 'GDPR', score: 87 }
  ];

  const securityPosture = [
    { category: 'Authentication', score: 85, fullMark: 100 },
    { category: 'Authorization', score: 78, fullMark: 100 },
    { category: 'Data Protection', score: 92, fullMark: 100 },
    { category: 'API Security', score: 75, fullMark: 100 },
    { category: 'Infrastructure', score: 88, fullMark: 100 },
    { category: 'Monitoring', score: 82, fullMark: 100 }
  ];

  const phase1RiskData = [
    { category: 'Authentication', score: 85 },
    { category: 'Data Protection', score: 65 },
    { category: 'Access Control', score: 75 },
    { category: 'Compliance', score: 90 }
  ];

  const phase2Threats = [
    {
      id: '1',
      category: 'Spoofing',
      description: 'Weak authentication on API endpoints',
      severity: 'High' as const,
      mitigation: 'Implement OAuth 2.0 with JWT tokens',
      component: 'User Authentication API'
    },
    {
      id: '2',
      category: 'Tampering',
      description: 'Unencrypted data transmission between services',
      severity: 'Critical' as const,
      mitigation: 'Enforce TLS 1.3 for all communications',
      component: 'All components'
    },
    {
      id: '3',
      category: 'Information Disclosure',
      description: 'Database credentials in configuration files',
      severity: 'High' as const,
      mitigation: 'Use environment variables and secret management',
      component: 'Application Server'
    },
    {
      id: '4',
      category: 'Denial of Service',
      description: 'No rate limiting on public APIs',
      severity: 'Medium' as const,
      mitigation: 'Implement rate limiting and throttling',
      component: 'User Authentication API'
    },
    {
      id: '5',
      category: 'Elevation of Privilege',
      description: 'Insufficient role-based access controls',
      severity: 'High' as const,
      mitigation: 'Implement RBAC with principle of least privilege',
      component: 'All components'
    }
  ];

  const phase3ValidationData = [
    { name: 'Architecture', value: 85, color: '#00B3B3' },
    { name: 'Authentication', value: 75, color: '#3B82F6' },
    { name: 'Data Security', value: 90, color: '#10B981' },
    { name: 'API Security', value: 70, color: '#F59E0B' }
  ];

  const activityLog = [
    { time: '10 min ago', action: 'Threat analysis completed for E-Commerce Platform', type: 'success', user: 'System' },
    { time: '1 hour ago', action: 'New project created: Healthcare Portal', type: 'info', user: user?.email || 'Admin' },
    { time: '2 hours ago', action: 'High risk detected in Banking API design', type: 'warning', user: 'Security Analyst' },
    { time: '3 hours ago', action: 'Phase 1 completed for Mobile App', type: 'success', user: user?.email || 'Admin' },
    { time: '5 hours ago', action: 'Compliance report generated', type: 'info', user: 'System' }
  ];

  const recentProjects = projects.slice(0, 5);

  const notifications = [
    { id: 1, title: 'Critical Threat Detected', message: 'SQL injection vulnerability found in Payment Gateway', time: '5 min ago', type: 'critical' },
    { id: 2, title: 'Analysis Complete', message: 'E-Commerce Platform security analysis finished', time: '1 hour ago', type: 'success' },
    { id: 3, title: 'New Assignment', message: 'Healthcare Portal assigned to your team', time: '2 hours ago', type: 'info' }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'High': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Low': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || project.currentPhase === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#050F22]">
      {/* Header */}
      <div className="border-b border-[#00B3B3]/20 bg-[#0A1F44]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center">
                  <img src={logoImage} alt="Logo" className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-white text-lg">AegisCycle AI</div>
                  <div className="text-xs text-[#00B3B3]">Security Operations Dashboard</div>
                </div>
              </div>

              {/* View Tabs */}
              <div className="hidden md:flex items-center gap-2 bg-white/5 rounded-lg p-1">
                <button
                  onClick={() => setActiveView('overview')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'overview'
                      ? 'bg-[#00B3B3] text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <BarChart3 className="w-4 h-4 inline mr-2" />
                  Overview
                </button>
                <button
                  onClick={() => setActiveView('projects')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'projects'
                      ? 'bg-[#00B3B3] text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <FolderOpen className="w-4 h-4 inline mr-2" />
                  Projects
                </button>
                <button
                  onClick={() => setActiveView('analytics')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'analytics'
                      ? 'bg-[#00B3B3] text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Activity className="w-4 h-4 inline mr-2" />
                  Analytics
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Button
                  onClick={() => setShowNotifications(!showNotifications)}
                  variant="ghost"
                  size="icon"
                  className="relative text-gray-400 hover:text-white hover:bg-white/5"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </Button>
                
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-80 bg-[#0A1F44] border border-[#00B3B3]/20 rounded-lg shadow-xl overflow-hidden"
                    >
                      <div className="p-4 border-b border-[#00B3B3]/20">
                        <h3 className="font-semibold text-white">Notifications</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map(notif => (
                          <div key={notif.id} className="p-4 border-b border-[#00B3B3]/10 hover:bg-white/5 transition-colors">
                            <div className="flex items-start gap-3">
                              <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                                notif.type === 'critical' ? 'bg-red-500' :
                                notif.type === 'success' ? 'bg-green-500' :
                                'bg-blue-500'
                              }`} />
                              <div className="flex-1 min-w-0">
                                <p className="text-white text-sm font-medium mb-1">{notif.title}</p>
                                <p className="text-gray-400 text-xs mb-2">{notif.message}</p>
                                <span className="text-xs text-gray-500">{notif.time}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="hidden sm:flex items-center gap-3 text-right">
                <div>
                  <div className="text-sm text-white font-medium">{user?.email}</div>
                  <div className="text-xs text-[#00B3B3]">Administrator</div>
                </div>
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center text-white font-semibold">
                  {user?.email?.charAt(0).toUpperCase() || 'A'}
                </div>
              </div>

              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Overview View */}
        {activeView === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {overviewStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 relative overflow-hidden">
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 blur-2xl`} />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                          <stat.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className={`flex items-center gap-1 text-sm ${
                          stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          {stat.change}
                        </div>
                      </div>
                      <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Charts */}
              <div className="lg:col-span-2 space-y-8">
                {/* Risk Trend Over Time */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-white">Risk Trend Analysis</h2>
                      <p className="text-sm text-gray-400 mt-1">Security vulnerabilities over time</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-[#00B3B3]/50 text-[#00B3B3]">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={riskTrendData}>
                        <defs>
                          <linearGradient id="colorCritical" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorMedium" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#00B3B3" opacity={0.1} />
                        <XAxis dataKey="month" stroke="#fff" fontSize={12} />
                        <YAxis stroke="#fff" fontSize={12} />
                        <RechartsTooltip
                          contentStyle={{ backgroundColor: '#0A1F44', border: '1px solid #00B3B3' }}
                          labelStyle={{ color: '#fff' }}
                        />
                        <Legend />
                        <Area type="monotone" dataKey="critical" stackId="1" stroke="#EF4444" fill="url(#colorCritical)" />
                        <Area type="monotone" dataKey="high" stackId="1" stroke="#F59E0B" fill="url(#colorHigh)" />
                        <Area type="monotone" dataKey="medium" stackId="1" stroke="#10B981" fill="url(#colorMedium)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                {/* Security Posture Radar */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <h2 className="text-xl font-semibold text-white mb-6">Security Posture Assessment</h2>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={securityPosture}>
                        <PolarGrid stroke="#00B3B3" opacity={0.3} />
                        <PolarAngleAxis dataKey="category" stroke="#fff" fontSize={12} />
                        <PolarRadiusAxis stroke="#00B3B3" opacity={0.5} />
                        <Radar name="Score" dataKey="score" stroke="#00B3B3" fill="#00B3B3" fillOpacity={0.6} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                {/* Compliance Scores */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <h2 className="text-xl font-semibold text-white mb-6">Compliance Framework Scores</h2>
                  <div className="space-y-4">
                    {complianceScores.map((framework, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-medium">{framework.framework}</span>
                          <span className="text-[#00B3B3] font-bold">{framework.score}%</span>
                        </div>
                        <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${framework.score}%` }}
                            transition={{ duration: 1, delay: idx * 0.1 }}
                            className={`h-full rounded-full ${
                              framework.score >= 90 ? 'bg-green-500' :
                              framework.score >= 75 ? 'bg-[#00B3B3]' :
                              'bg-yellow-500'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Right Column - Lists */}
              <div className="space-y-8">
                {/* Threat Distribution */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <h2 className="text-xl font-semibold text-white mb-6">Threat Distribution</h2>
                  <div className="h-64 mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={threatDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={(entry) => `${entry.value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {threatDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2">
                    {threatDistribution.map((threat, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: threat.color }} />
                          <span className="text-gray-300">{threat.name}</span>
                        </div>
                        <span className="text-white font-semibold">{threat.value}%</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Recent Projects */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-white">Recent Projects</h2>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setActiveView('projects')}
                      className="text-[#00B3B3] hover:text-white"
                    >
                      View All
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {recentProjects.map(project => (
                      <div
                        key={project.id}
                        onClick={() => {
                          setCurrentProjectId(project.id);
                          setActiveView('projects');
                        }}
                        className="p-3 rounded-lg bg-white/5 border border-[#00B3B3]/20 hover:border-[#00B3B3]/40 cursor-pointer transition-all"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-white text-sm font-semibold">{project.name}</h3>
                          <Badge className={
                            project.currentPhase === 'requirement' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                            project.currentPhase === 'design' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                            'bg-purple-500/20 text-purple-400 border-purple-500/30'
                          }>
                            {project.currentPhase}
                          </Badge>
                        </div>
                        <p className="text-gray-400 text-xs line-clamp-2">{project.description}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Activity Log */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <h2 className="text-xl font-semibold text-white mb-4">Activity Log</h2>
                  <div className="space-y-4">
                    {activityLog.map((activity, index) => (
                      <div key={index} className="flex gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          activity.type === 'success' ? 'bg-green-500' :
                          activity.type === 'warning' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-300">{activity.action}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <p className="text-xs text-gray-500">{activity.time}</p>
                            <span className="text-xs text-gray-600">•</span>
                            <p className="text-xs text-gray-500">{activity.user}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {/* Projects View */}
        {activeView === 'projects' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Project Management Header */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Project Management</h1>
                <p className="text-gray-400">Manage and monitor your security projects</p>
              </div>
              <Dialog open={showCreateProject} onOpenChange={setShowCreateProject}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0">
                    <PlusCircle className="w-5 h-5 mr-2" />
                    Create New Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#0A1F44] border-[#00B3B3]/20 max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-white text-2xl">Create New Project</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Set up a new security assessment project
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 pt-4">
                    <div>
                      <Label className="text-white mb-2">Project Name *</Label>
                      <Input
                        value={newProjectName}
                        onChange={(e) => setNewProjectName(e.target.value)}
                        placeholder="Enter project name..."
                        className="bg-white/5 border-[#00B3B3]/20 text-white mt-2"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2">Description</Label>
                      <Textarea
                        value={newProjectDesc}
                        onChange={(e) => setNewProjectDesc(e.target.value)}
                        placeholder="Enter project description..."
                        className="bg-white/5 border-[#00B3B3]/20 text-white mt-2"
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2">Priority Level</Label>
                      <Select value={newProjectPriority} onValueChange={setNewProjectPriority}>
                        <SelectTrigger className="bg-white/5 border-[#00B3B3]/20 text-white mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#0A1F44] border-[#00B3B3]/20">
                          <SelectItem value="low" className="text-white">Low Priority</SelectItem>
                          <SelectItem value="medium" className="text-white">Medium Priority</SelectItem>
                          <SelectItem value="high" className="text-white">High Priority</SelectItem>
                          <SelectItem value="critical" className="text-white">Critical</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <Button
                        onClick={handleCreateProject}
                        className="flex-1 bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
                      >
                        Create Project
                      </Button>
                      <Button
                        onClick={() => setShowCreateProject(false)}
                        variant="outline"
                        className="flex-1 border-[#00B3B3]/50 text-[#00B3B3]"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Filters and Search */}
            <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects..."
                    className="bg-white/5 border-[#00B3B3]/20 text-white pl-11"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full md:w-48 bg-white/5 border-[#00B3B3]/20 text-white">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0A1F44] border-[#00B3B3]/20">
                    <SelectItem value="all" className="text-white">All Phases</SelectItem>
                    <SelectItem value="requirement" className="text-white">Requirement</SelectItem>
                    <SelectItem value="design" className="text-white">Design</SelectItem>
                    <SelectItem value="development" className="text-white">Development</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProjects.map(project => (
                <Card
                  key={project.id}
                  className={`p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 hover:border-[#00B3B3]/40 transition-all cursor-pointer ${
                    currentProjectId === project.id ? 'ring-2 ring-[#00B3B3]' : ''
                  }`}
                  onClick={() => setCurrentProjectId(project.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2">{project.name}</h3>
                      <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className={
                      project.currentPhase === 'requirement' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                      project.currentPhase === 'design' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                      'bg-purple-500/20 text-purple-400 border-purple-500/30'
                    }>
                      <FileText className="w-3 h-3 mr-1" />
                      {project.currentPhase.charAt(0).toUpperCase() + project.currentPhase.slice(1)}
                    </Badge>
                    <Badge className="bg-[#00B3B3]/20 text-[#00B3B3] border-[#00B3B3]/30">
                      <Calendar className="w-3 h-3 mr-1" />
                      {project.createdAt}
                    </Badge>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <Users className="w-3 h-3 mr-1" />
                      {project.assignedTo}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-white font-semibold">
                        {project.currentPhase === 'requirement' ? '33%' :
                         project.currentPhase === 'design' ? '66%' : '100%'}
                      </span>
                    </div>
                    <Progress 
                      value={
                        project.currentPhase === 'requirement' ? 33 :
                        project.currentPhase === 'design' ? 66 : 100
                      } 
                      className="h-2"
                    />
                  </div>

                  {project.requirementData?.aiAnalysis && (
                    <div className="mt-4 p-3 rounded-lg bg-[#00B3B3]/10 border border-[#00B3B3]/20">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-300">Risk Score</span>
                        <span className="text-[#00B3B3] font-bold text-lg">
                          {project.requirementData.aiAnalysis.riskScore}/100
                        </span>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {/* SDLC Workflow - Only if project selected */}
            {currentProjectId && (
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <h2 className="text-2xl font-semibold text-white mb-6">SDLC Phase Workflow</h2>

                <Tabs value={activePhase} onValueChange={(v) => setActivePhase(v as any)} className="w-full">
                  <TabsList className="grid w-full grid-cols-3 bg-white/5 border border-[#00B3B3]/20 mb-6">
                    <TabsTrigger 
                      value="requirement" 
                      className="data-[state=active]:bg-[#00B3B3] data-[state=active]:text-white"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Phase 1: Requirements
                    </TabsTrigger>
                    <TabsTrigger 
                      value="design"
                      className="data-[state=active]:bg-[#00B3B3] data-[state=active]:text-white"
                    >
                      <Layout className="w-4 h-4 mr-2" />
                      Phase 2: Design
                    </TabsTrigger>
                    <TabsTrigger 
                      value="development"
                      className="data-[state=active]:bg-[#00B3B3] data-[state=active]:text-white"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Phase 3: Development
                    </TabsTrigger>
                  </TabsList>

                  {/* Phase 1: Requirements */}
                  <TabsContent value="requirement">
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                          <div className="flex items-center gap-3">
                            <Lock className="w-5 h-5 text-[#00B3B3]" />
                            <Label className="text-white">Authentication Required</Label>
                          </div>
                          <Switch checked={authentication} onCheckedChange={setAuthentication} />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                          <div className="flex items-center gap-3">
                            <Database className="w-5 h-5 text-[#00B3B3]" />
                            <Label className="text-white">Sensitive Data Involved</Label>
                          </div>
                          <Switch checked={sensitiveData} onCheckedChange={setSensitiveData} />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                          <div className="flex items-center gap-3">
                            <Shield className="w-5 h-5 text-[#00B3B3]" />
                            <Label className="text-white">Encryption Required</Label>
                          </div>
                          <Switch checked={encryption} onCheckedChange={setEncryption} />
                        </div>
                      </div>

                      <div>
                        <Label className="text-white mb-3 text-lg">Compliance Requirements</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                          {complianceOptions.map(option => (
                            <div
                              key={option}
                              className="flex items-center space-x-2 p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20 hover:border-[#00B3B3]/40 transition-colors"
                            >
                              <Checkbox
                                id={option}
                                checked={compliance.includes(option)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setCompliance([...compliance, option]);
                                  } else {
                                    setCompliance(compliance.filter(c => c !== option));
                                  }
                                }}
                              />
                              <label htmlFor={option} className="text-sm text-white cursor-pointer flex-1">
                                {option}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* File Upload Section */}
                      <div>
                        <Label className="text-white mb-3 text-lg">Upload Requirements Document</Label>
                        <div className="mt-3">
                          <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            onChange={handleFileInputChange}
                            accept=".pdf,.doc,.docx,.txt"
                          />
                          
                          <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                              isDragging
                                ? 'border-[#00B3B3] bg-[#00B3B3]/10'
                                : uploadSuccess
                                ? 'border-green-500/50 bg-green-500/5'
                                : 'border-[#00B3B3]/30 bg-white/5 hover:border-[#00B3B3]/50'
                            }`}
                          >
                            {!uploadedFile ? (
                              <div>
                                <div className="w-16 h-16 rounded-full bg-[#00B3B3]/10 flex items-center justify-center mx-auto mb-4">
                                  <Upload className="w-8 h-8 text-[#00B3B3]" />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">Drag and drop your file here</h3>
                                <p className="text-gray-400 text-sm mb-4">or</p>
                                <Button
                                  onClick={() => document.getElementById('file-upload')?.click()}
                                  variant="outline"
                                  className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
                                >
                                  <Upload className="w-4 h-4 mr-2" />
                                  Upload File
                                </Button>
                                <p className="text-gray-500 text-xs mt-4">Supported formats: PDF, DOC, DOCX, TXT</p>
                              </div>
                            ) : (
                              <div>
                                {isUploading ? (
                                  <div>
                                    <div className="w-16 h-16 rounded-full bg-[#00B3B3]/20 flex items-center justify-center mx-auto mb-4">
                                      <Upload className="w-8 h-8 text-[#00B3B3] animate-pulse" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white mb-4">Uploading {uploadedFile.name}...</h3>
                                    <div className="max-w-md mx-auto">
                                      <Progress value={uploadProgress} className="h-3 mb-2" />
                                      <p className="text-[#00B3B3] text-sm font-medium">{uploadProgress}% Complete</p>
                                    </div>
                                  </div>
                                ) : uploadSuccess ? (
                                  <div>
                                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white mb-2">Upload Successful!</h3>
                                    <p className="text-gray-400 text-sm mb-4">{uploadedFile.name} has been uploaded</p>
                                    <Button
                                      onClick={() => {
                                        setUploadedFile(null);
                                        setUploadSuccess(false);
                                        setUploadProgress(0);
                                      }}
                                      variant="outline"
                                      size="sm"
                                      className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
                                    >
                                      Upload Another File
                                    </Button>
                                  </div>
                                ) : null}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <Button
                        onClick={handlePhase1Analysis}
                        disabled={analyzingPhase1}
                        size="lg"
                        className="w-full bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
                      >
                        {analyzingPhase1 ? (
                          <>
                            <Brain className="w-5 h-5 mr-2 animate-pulse" />
                            AI Analyzing Requirements...
                          </>
                        ) : (
                          <>
                            <Brain className="w-5 h-5 mr-2" />
                            Analyze with AI
                          </>
                        )}
                      </Button>

                      <AnimatePresence>
                        {showPhase1Analysis && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-6 pt-6 border-t border-[#00B3B3]/20"
                          >
                            <div className="p-8 rounded-lg bg-gradient-to-br from-[#00B3B3]/10 to-[#0A1F44]/10 border border-[#00B3B3]/30">
                              <div className="flex items-center justify-between mb-4">
                                <h3 className="text-2xl font-semibold text-white">Overall Risk Score</h3>
                                <div className="text-5xl font-bold text-[#00B3B3]">78/100</div>
                              </div>
                              <Progress value={78} className="h-4" />
                              <p className="text-gray-400 text-sm mt-3">Medium risk level - Review recommendations below</p>
                            </div>

                            <div className="h-80 bg-white/5 rounded-lg p-6">
                              <h3 className="text-lg font-semibold text-white mb-4">Risk Breakdown by Category</h3>
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={phase1RiskData}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#00B3B3" opacity={0.1} />
                                  <XAxis dataKey="category" stroke="#fff" fontSize={12} />
                                  <YAxis stroke="#fff" fontSize={12} />
                                  <RechartsTooltip
                                    contentStyle={{ backgroundColor: '#0A1F44', border: '1px solid #00B3B3' }}
                                    labelStyle={{ color: '#fff' }}
                                  />
                                  <Bar dataKey="score" fill="#00B3B3" radius={[8, 8, 0, 0]} />
                                </BarChart>
                              </ResponsiveContainer>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                                  Missing Requirements
                                </h4>
                                <ul className="space-y-2">
                                  {['Multi-factor authentication specification', 'Session timeout configuration', 'Rate limiting requirements', 'Data retention policy'].map((item, idx) => (
                                    <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                                      <span className="text-yellow-500 mt-1">•</span>
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </Card>

                              <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                                  Security Checklist
                                </h4>
                                <ul className="space-y-2">
                                  {['Authentication mechanism defined', 'Encryption standards specified', 'Compliance requirements documented', 'Access control defined'].map((item, idx) => (
                                    <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </Card>
                            </div>

                            <div className="flex gap-4">
                              <Button
                                variant="outline"
                                size="lg"
                                className="flex-1 border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
                              >
                                <Download className="w-5 h-5 mr-2" />
                                Generate Report
                              </Button>
                              <Button
                                onClick={completePhase1}
                                size="lg"
                                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white border-0"
                              >
                                Complete Phase 1
                                <ArrowRight className="w-5 h-5 ml-2" />
                              </Button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </TabsContent>

                  {/* Phase 2: Design */}
                  <TabsContent value="design">
                    <div className="space-y-6">
                      {/* Smart Risk Warning */}
                      {!phase1Completed && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-yellow-500/10 border-2 border-yellow-500/50 rounded-lg p-6"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                              <AlertTriangle className="w-6 h-6 text-yellow-500" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-yellow-500 mb-2">⚠️ Missing Requirement Security Inputs</h3>
                              <p className="text-gray-300 mb-3">
                                Phase 1 (Requirements Analysis) has not been completed. This increases design phase risk calculations.
                              </p>
                              <div className="bg-yellow-500/5 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-sm text-yellow-400 font-medium mb-2">🧮 Smart Risk Algorithm Active:</p>
                                <p className="text-sm text-gray-300">
                                  <strong className="text-yellow-500">Risk Score Multiplier: 1.3x</strong> - Design threats will be weighted higher due to missing requirement context
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      <div className="border-2 border-dashed border-[#00B3B3]/30 rounded-lg p-12 text-center bg-white/5">
                        {!architectureUploaded ? (
                          <div>
                            <div className="w-20 h-20 rounded-full bg-[#00B3B3]/10 flex items-center justify-center mx-auto mb-4">
                              <Upload className="w-10 h-10 text-[#00B3B3]" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Upload Architecture Diagram</h3>
                            <p className="text-gray-400 mb-6">Supported formats: PNG, JPG, PDF, SVG</p>
                            <Button
                              onClick={handleArchitectureUpload}
                              size="lg"
                              variant="outline"
                              className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
                            >
                              <Upload className="w-5 h-5 mr-2" />
                              Choose File
                            </Button>
                          </div>
                        ) : (
                          <div>
                            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                              <CheckCircle2 className="w-10 h-10 text-green-500" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Architecture Uploaded Successfully</h3>
                            <p className="text-gray-400">{components.length} components identified and classified</p>
                          </div>
                        )}
                      </div>

                      {architectureUploaded && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Component Classification</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {components.map((comp, idx) => (
                                <div key={idx} className="p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20 flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    {comp.type === 'API' && <Globe className="w-5 h-5 text-[#00B3B3]" />}
                                    {comp.type === 'Database' && <Database className="w-5 h-5 text-[#00B3B3]" />}
                                    {comp.type === 'Client' && <Smartphone className="w-5 h-5 text-[#00B3B3]" />}
                                    {comp.type === 'Server' && <Server className="w-5 h-5 text-[#00B3B3]" />}
                                    <span className="text-white font-medium">{comp.name}</span>
                                  </div>
                                  <Badge className="bg-[#00B3B3]/20 text-[#00B3B3] border-[#00B3B3]/30">
                                    {comp.type}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <Button
                            onClick={handlePhase2Analysis}
                            disabled={analyzingPhase2}
                            size="lg"
                            className="w-full bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
                          >
                            {analyzingPhase2 ? (
                              <>
                                <Brain className="w-5 h-5 mr-2 animate-pulse" />
                                Running STRIDE Analysis...
                              </>
                            ) : (
                              <>
                                <Shield className="w-5 h-5 mr-2" />
                                Run Threat Modeling
                              </>
                            )}
                          </Button>
                        </motion.div>
                      )}

                      <AnimatePresence>
                        {showPhase2Analysis && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6 pt-6 border-t border-[#00B3B3]/20"
                          >
                            <div className="p-8 rounded-lg bg-gradient-to-br from-red-500/10 to-[#0A1F44]/10 border border-red-500/30">
                              <div className="flex items-center justify-between mb-4">
                                <div>
                                  <h3 className="text-2xl font-semibold text-white mb-2">STRIDE Threat Analysis</h3>
                                  {!phase1Completed && (
                                    <div className="flex items-center gap-2 text-yellow-500 text-sm">
                                      <AlertTriangle className="w-4 h-4" />
                                      <span>Risk multiplier applied: 1.3x</span>
                                    </div>
                                  )}
                                </div>
                                <div className="text-right">
                                  <div className="text-5xl font-bold text-red-400">
                                    {!phase1Completed ? Math.min(100, Math.round(82 * 1.3)) : 82}/100
                                  </div>
                                  {!phase1Completed && (
                                    <p className="text-xs text-gray-400 mt-1">Base: 82 × 1.3</p>
                                  )}
                                </div>
                              </div>
                              <Progress value={!phase1Completed ? Math.min(100, Math.round(82 * 1.3)) : 82} className="h-4" />
                              <p className="text-gray-400 text-sm mt-3">
                                {!phase1Completed ? 'Elevated' : 'High'} Risk - {phase2Threats.length} threats identified across components
                              </p>
                            </div>

                            <div className="space-y-4">
                              <h3 className="text-lg font-semibold text-white">Detected Threats</h3>
                              {phase2Threats.map(threat => (
                                <div
                                  key={threat.id}
                                  className="p-6 rounded-lg bg-white/5 border border-[#00B3B3]/20"
                                >
                                  <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                      <AlertTriangle className={`w-6 h-6 ${
                                        threat.severity === 'Critical' ? 'text-red-500' :
                                        threat.severity === 'High' ? 'text-orange-500' :
                                        threat.severity === 'Medium' ? 'text-yellow-500' :
                                        'text-blue-500'
                                      }`} />
                                      <div>
                                        <h4 className="font-semibold text-white text-lg">{threat.category}</h4>
                                        <p className="text-xs text-gray-400 mt-1">Affects: {threat.component}</p>
                                      </div>
                                    </div>
                                    <Badge className={getSeverityColor(threat.severity)}>
                                      {threat.severity}
                                    </Badge>
                                  </div>
                                  <p className="text-gray-300 mb-4">{threat.description}</p>
                                  <div className="p-4 rounded bg-[#00B3B3]/10 border border-[#00B3B3]/20">
                                    <p className="text-xs text-gray-400 mb-2 flex items-center gap-2">
                                      <CheckCircle2 className="w-4 h-4 text-[#00B3B3]" />
                                      Recommended Mitigation:
                                    </p>
                                    <p className="text-sm text-[#00B3B3]">{threat.mitigation}</p>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="flex gap-4">
                              <Button
                                variant="outline"
                                size="lg"
                                className="flex-1 border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
                              >
                                <Download className="w-5 h-5 mr-2" />
                                Download Threat Model
                              </Button>
                              <Button
                                onClick={completePhase2}
                                size="lg"
                                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white border-0"
                              >
                                Complete Phase 2
                                <ArrowRight className="w-5 h-5 ml-2" />
                              </Button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </TabsContent>

                  {/* Phase 3: Development */}
                  <TabsContent value="development">
                    <div className="space-y-6">
                      {/* Smart Risk Warning */}
                      {(!phase1Completed || !phase2Completed) && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-red-500/10 border-2 border-red-500/50 rounded-lg p-6"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                              <AlertTriangle className="w-6 h-6 text-red-500" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-red-500 mb-2">🚨 Critical: Missing Security Phase Inputs</h3>
                              <p className="text-gray-300 mb-3">
                                Previous phase(s) have not been completed. This significantly increases development phase risk calculations.
                              </p>
                              <div className="bg-red-500/5 border border-red-500/30 rounded-lg p-4 space-y-3">
                                <div>
                                  <p className="text-sm text-red-400 font-medium mb-2">🧮 Smart Risk Algorithm Active:</p>
                                  {!phase1Completed && (
                                    <p className="text-sm text-gray-300 mb-1">
                                      • <strong className="text-red-400">Requirements Risk Multiplier: 1.3x</strong> - Missing security requirements context
                                    </p>
                                  )}
                                  {!phase2Completed && (
                                    <p className="text-sm text-gray-300">
                                      • <strong className="text-red-400">Design Risk Multiplier: 1.25x</strong> - Missing threat model and architecture security analysis
                                    </p>
                                  )}
                                </div>
                                {!phase1Completed && !phase2Completed && (
                                  <div className="pt-3 border-t border-red-500/30">
                                    <p className="text-sm font-semibold text-red-400">
                                      Combined Risk Multiplier: {(1.3 * 1.25).toFixed(2)}x (1.625x total risk increase)
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      <div className="border-2 border-dashed border-[#00B3B3]/30 rounded-lg p-12 text-center bg-white/5">
                        {!codeUploaded ? (
                          <div>
                            <div className="w-20 h-20 rounded-full bg-[#00B3B3]/10 flex items-center justify-center mx-auto mb-4">
                              <Code className="w-10 h-10 text-[#00B3B3]" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Upload Code for Validation</h3>
                            <p className="text-gray-400 mb-6">Supported: ZIP, Git repository, or individual files</p>
                            <Button
                              onClick={handleCodeUpload}
                              size="lg"
                              variant="outline"
                              className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
                            >
                              <Upload className="w-5 h-5 mr-2" />
                              Upload Code
                            </Button>
                          </div>
                        ) : (
                          <div>
                            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                              <CheckCircle2 className="w-10 h-10 text-green-500" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Code Uploaded Successfully</h3>
                            <p className="text-gray-400">Security validation in progress...</p>
                          </div>
                        )}
                      </div>

                      <AnimatePresence>
                        {showPhase3Analysis && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="p-6 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                                <h3 className="text-lg font-semibold text-white mb-6">Security Score Distribution</h3>
                                <div className="h-64">
                                  <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                      <Pie
                                        data={phase3ValidationData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={(entry) => `${entry.name}: ${entry.value}%`}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                      >
                                        {phase3ValidationData.map((entry, index) => (
                                          <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                      </Pie>
                                      <RechartsTooltip />
                                    </PieChart>
                                  </ResponsiveContainer>
                                </div>
                              </div>

                              <div className="p-6 rounded-lg bg-gradient-to-br from-green-500/10 to-[#0A1F44]/10 border border-green-500/30 flex flex-col items-center justify-center">
                                <div className="text-center">
                                  {(!phase1Completed || !phase2Completed) && (
                                    <div className="mb-4 px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/30">
                                      <p className="text-xs text-red-400 font-medium">
                                        ⚠️ Risk Multiplier: {(calculateRiskMultiplier('development').multiplier).toFixed(2)}x Applied
                                      </p>
                                    </div>
                                  )}
                                  <div className="text-7xl font-bold text-green-400 mb-4">
                                    {(!phase1Completed || !phase2Completed) 
                                      ? Math.max(0, Math.round(80 / calculateRiskMultiplier('development').multiplier))
                                      : 80}%
                                  </div>
                                  {!phase1Completed || !phase2Completed ? (
                                    <>
                                      <p className="text-xl text-yellow-400 font-semibold mb-2">Adjusted for Missing Phases</p>
                                      <p className="text-gray-400 text-sm">Base score: 80% ÷ {calculateRiskMultiplier('development').multiplier.toFixed(2)} = reduced confidence</p>
                                    </>
                                  ) : (
                                    <>
                                      <p className="text-xl text-white font-semibold mb-2">Ready for Production</p>
                                      <p className="text-gray-400">All critical security controls validated</p>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                              <h3 className="text-lg font-semibold text-white mb-4">Validation Summary</h3>
                              <div className="space-y-3">
                                {[
                                  { label: 'Code Quality', score: 88, status: 'Excellent' },
                                  { label: 'Security Controls', score: 92, status: 'Excellent' },
                                  { label: 'Vulnerability Scan', score: 75, status: 'Good' },
                                  { label: 'Dependency Check', score: 85, status: 'Excellent' }
                                ].map((item, idx) => (
                                  <div key={idx}>
                                    <div className="flex items-center justify-between mb-2">
                                      <span className="text-white">{item.label}</span>
                                      <div className="flex items-center gap-3">
                                        <span className="text-[#00B3B3] font-semibold">{item.score}%</span>
                                        <Badge className={
                                          item.score >= 90 ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                                          item.score >= 75 ? 'bg-[#00B3B3]/20 text-[#00B3B3] border-[#00B3B3]/30' :
                                          'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                                        }>
                                          {item.status}
                                        </Badge>
                                      </div>
                                    </div>
                                    <Progress value={item.score} className="h-2" />
                                  </div>
                                ))}
                              </div>
                            </Card>

                            <Button
                              variant="outline"
                              size="lg"
                              className="w-full border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
                            >
                              <Download className="w-5 h-5 mr-2" />
                              Download Complete Validation Report
                            </Button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </TabsContent>
                </Tabs>
              </Card>
            )}
          </motion.div>
        )}

        {/* Analytics View */}
        {activeView === 'analytics' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Security Analytics</h1>
              <p className="text-gray-400">Comprehensive insights into your security posture</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Compliance Framework Scores */}
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <h2 className="text-xl font-semibold text-white mb-6">Compliance Status</h2>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={complianceScores} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#00B3B3" opacity={0.1} />
                      <XAxis type="number" stroke="#fff" fontSize={12} domain={[0, 100]} />
                      <YAxis dataKey="framework" type="category" stroke="#fff" fontSize={12} width={80} />
                      <RechartsTooltip
                        contentStyle={{ backgroundColor: '#0A1F44', border: '1px solid #00B3B3' }}
                        labelStyle={{ color: '#fff' }}
                      />
                      <Bar dataKey="score" fill="#00B3B3" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Threat Distribution */}
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <h2 className="text-xl font-semibold text-white mb-6">STRIDE Threat Categories</h2>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={threatDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={true}
                        label={(entry) => `${entry.name}: ${entry.value}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {threatDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Risk Trend */}
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20 lg:col-span-2">
                <h2 className="text-xl font-semibold text-white mb-6">6-Month Risk Trend</h2>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={riskTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#00B3B3" opacity={0.1} />
                      <XAxis dataKey="month" stroke="#fff" fontSize={12} />
                      <YAxis stroke="#fff" fontSize={12} />
                      <RechartsTooltip
                        contentStyle={{ backgroundColor: '#0A1F44', border: '1px solid #00B3B3' }}
                        labelStyle={{ color: '#fff' }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="critical" stroke="#EF4444" strokeWidth={2} />
                      <Line type="monotone" dataKey="high" stroke="#F59E0B" strokeWidth={2} />
                      <Line type="monotone" dataKey="medium" stroke="#10B981" strokeWidth={2} />
                      <Line type="monotone" dataKey="low" stroke="#3B82F6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
