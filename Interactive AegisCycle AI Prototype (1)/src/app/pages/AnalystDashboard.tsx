import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { 
  Shield, LogOut, Upload, FolderOpen, BarChart3, AlertTriangle, CheckCircle2, 
  Download, Database, Server, Globe, Smartphone, Brain, Bell, Search, Filter,
  Target, Activity, TrendingUp, TrendingDown, FileText, Eye, Calendar, PlusCircle,
  Code, Lock, FileCode, Package, GitBranch, BookOpen, Zap, Edit, ChevronRight
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Label } from '../components/ui/label';
import { Progress } from '../components/ui/progress';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Checkbox } from '../components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '../components/ui/dialog';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { toast } from 'sonner';
import logoImage from 'figma:asset/2c342cc0bccd2a1300f4385eb96898772fda95da.png';
import { RequirementAnalysisReport } from '../components/RequirementAnalysisReport';
import { CodeReviewReport } from '../components/CodeReviewReport';

export default function AnalystDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { projects, addProject, currentProjectId, setCurrentProjectId } = useApp();

  const [activeView, setActiveView] = useState<'overview' | 'workspace'>('overview');
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Create Project Dialog
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [newProjectDomain, setNewProjectDomain] = useState('web-application');
  const [newProjectPhase, setNewProjectPhase] = useState<'requirement' | 'design' | 'development'>('requirement');

  // Workspace tabs
  const [activeWorkspace, setActiveWorkspace] = useState<'requirements' | 'design' | 'code-review' | 'report'>('requirements');
  
  // Requirement Analysis State
  const [authentication, setAuthentication] = useState(false);
  const [sensitiveData, setSensitiveData] = useState(false);
  const [encryption, setEncryption] = useState(false);
  const [dataStorage, setDataStorage] = useState(false);
  const [thirdPartyAPIs, setThirdPartyAPIs] = useState(false);
  const [compliance, setCompliance] = useState<string[]>([]);
  const [showRequirementAnalysis, setShowRequirementAnalysis] = useState(false);
  const [analyzingRequirements, setAnalyzingRequirements] = useState(false);
  
  // File Upload State for Requirements
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Phase Completion Tracking for Smart Risk Algorithm
  const [requirementsCompleted, setRequirementsCompleted] = useState(false);
  const [designCompleted, setDesignCompleted] = useState(false);

  // Design Threat Modeling State
  const [architectureUploaded, setArchitectureUploaded] = useState(false);
  const [components, setComponents] = useState<Array<{ name: string; type: string }>>([]);
  const [showThreatAnalysis, setShowThreatAnalysis] = useState(false);
  const [analyzingThreats, setAnalyzingThreats] = useState(false);

  // Code Review State
  const [codeUploaded, setCodeUploaded] = useState(false);
  const [showCodeAnalysis, setShowCodeAnalysis] = useState(false);
  const [analyzingCode, setAnalyzingCode] = useState(false);
  const [sourceCode, setSourceCode] = useState('');
  const [codeLanguage, setCodeLanguage] = useState('javascript');

  // Requirements Text State
  const [requirementsText, setRequirementsText] = useState('');

  // Smart Risk Algorithm - Calculate Phase Weight Multiplier
  const calculateRiskMultiplier = (currentWorkspace: 'requirements' | 'design' | 'code-review' | 'report') => {
    let multiplier = 1.0;
    let missingPhases: string[] = [];

    if (currentWorkspace === 'design' && !requirementsCompleted) {
      multiplier *= 1.3;
      missingPhases.push('Requirements Analysis');
    }
    
    if (currentWorkspace === 'code-review') {
      if (!requirementsCompleted) {
        multiplier *= 1.3;
        missingPhases.push('Requirements Analysis');
      }
      if (!designCompleted) {
        multiplier *= 1.25;
        missingPhases.push('Design & Threat Modeling');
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
        description: newProjectDesc || 'Security assessment project',
        currentPhase: newProjectPhase,
        createdAt: new Date().toISOString().split('T')[0],
        assignedTo: user?.email || 'Security Analyst',
        domain: newProjectDomain
      };
      addProject(newProject);
      setCurrentProjectId(newProject.id);
      setNewProjectName('');
      setNewProjectDesc('');
      setNewProjectDomain('web-application');
      setNewProjectPhase('requirement');
      setShowCreateProject(false);
      setActiveView('workspace');
      toast.success('Project created successfully');
    }
  };

  const handleRequirementAnalysis = () => {
    if (!requirementsText.trim()) {
      toast.error('Please enter requirements text to analyze');
      return;
    }
    setAnalyzingRequirements(true);
    setTimeout(() => {
      setAnalyzingRequirements(false);
      setShowRequirementAnalysis(true);
      setRequirementsCompleted(true);
      toast.success('Security risk analysis complete');
    }, 2500);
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

  const handleThreatAnalysis = () => {
    setAnalyzingThreats(true);
    setTimeout(() => {
      setAnalyzingThreats(false);
      setShowThreatAnalysis(true);
      setDesignCompleted(true);
      toast.success('STRIDE threat analysis complete');
    }, 2500);
  };

  const handleCodeAnalysis = () => {
    if (!sourceCode.trim()) {
      toast.error('Please enter source code to analyze');
      return;
    }
    setCodeUploaded(true);
    setAnalyzingCode(true);
    setTimeout(() => {
      setAnalyzingCode(false);
      setShowCodeAnalysis(true);
      toast.success('Code security analysis complete');
    }, 3000);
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

  const assignedProjects = projects.slice(0, 3);

  const overviewStats = [
    { label: 'Total Projects', value: projects.length, change: '+2', trend: 'up', icon: FolderOpen, color: 'from-blue-500 to-blue-600' },
    { label: 'Threats Analyzed', value: '156', change: '+24', trend: 'up', icon: AlertTriangle, color: 'from-red-500 to-red-600' },
    { label: 'Avg Risk Score', value: '75', change: '-5', trend: 'down', icon: BarChart3, color: 'from-[#00B3B3] to-[#00D4D4]' },
    { label: 'Reports Generated', value: '28', change: '+8', trend: 'up', icon: FileText, color: 'from-green-500 to-green-600' }
  ];

  const complianceOptions = ['ISO 27001', 'OWASP Top 10', 'PCI-DSS', 'HIPAA', 'GDPR', 'SOC 2'];

  const requirementRiskData = [
    { category: 'Authentication', score: 78, status: 'Medium' },
    { category: 'Data Protection', score: 65, status: 'High' },
    { category: 'Access Control', score: 82, status: 'Low' },
    { category: 'Compliance', score: 90, status: 'Low' },
    { category: 'API Security', score: 70, status: 'Medium' }
  ];

  const threats = [
    {
      id: '1',
      category: 'Spoofing',
      description: 'Weak authentication mechanism on API endpoints',
      severity: 'High' as const,
      mitigation: 'Implement OAuth 2.0 with JWT tokens and MFA',
      component: 'User Authentication API',
      cwe: 'CWE-287'
    },
    {
      id: '2',
      category: 'Tampering',
      description: 'Unencrypted data transmission between microservices',
      severity: 'Critical' as const,
      mitigation: 'Enforce TLS 1.3 for all inter-service communications',
      component: 'All components',
      cwe: 'CWE-319'
    },
    {
      id: '3',
      category: 'Information Disclosure',
      description: 'Database credentials exposed in configuration files',
      severity: 'High' as const,
      mitigation: 'Use environment variables and HashiCorp Vault',
      component: 'Application Server',
      cwe: 'CWE-200'
    },
    {
      id: '4',
      category: 'Denial of Service',
      description: 'Missing rate limiting on public-facing APIs',
      severity: 'Medium' as const,
      mitigation: 'Implement API Gateway with rate limiting',
      component: 'User Authentication API',
      cwe: 'CWE-770'
    },
    {
      id: '5',
      category: 'Elevation of Privilege',
      description: 'Insufficient role-based access control implementation',
      severity: 'High' as const,
      mitigation: 'Implement RBAC with principle of least privilege',
      component: 'All components',
      cwe: 'CWE-269'
    }
  ];

  const codeVulnerabilities = [
    { type: 'SQL Injection', severity: 'Critical', count: 3, files: ['UserService.java', 'ProductDAO.java'] },
    { type: 'XSS', severity: 'High', count: 7, files: ['dashboard.jsx', 'profile.jsx'] },
    { type: 'Hardcoded Secrets', severity: 'Critical', count: 2, files: ['config.js', 'database.config.js'] },
    { type: 'Insecure Deserialization', severity: 'High', count: 1, files: ['APIHandler.java'] },
    { type: 'Missing Input Validation', severity: 'Medium', count: 12, files: ['FormController.js', 'Validator.java'] }
  ];

  const codeQualityMetrics = [
    { name: 'Security Score', value: 68, color: '#EF4444' },
    { name: 'Code Quality', value: 82, color: '#00B3B3' },
    { name: 'Test Coverage', value: 75, color: '#10B981' },
    { name: 'Documentation', value: 60, color: '#F59E0B' }
  ];

  const securityPosture = [
    { category: 'Authentication', score: 85, fullMark: 100 },
    { category: 'Authorization', score: 78, fullMark: 100 },
    { category: 'Data Protection', score: 92, fullMark: 100 },
    { category: 'API Security', score: 75, fullMark: 100 },
    { category: 'Infrastructure', score: 88, fullMark: 100 },
    { category: 'Monitoring', score: 82, fullMark: 100 }
  ];

  const weeklyActivity = [
    { day: 'Mon', threats: 12, analyzed: 8 },
    { day: 'Tue', threats: 15, analyzed: 12 },
    { day: 'Wed', threats: 8, analyzed: 6 },
    { day: 'Thu', threats: 18, analyzed: 15 },
    { day: 'Fri', threats: 22, analyzed: 20 },
    { day: 'Sat', threats: 5, analyzed: 5 },
    { day: 'Sun', threats: 3, analyzed: 3 }
  ];

  const threatDistribution = [
    { name: 'Spoofing', value: 18, color: '#EF4444' },
    { name: 'Tampering', value: 24, color: '#F59E0B' },
    { name: 'Repudiation', value: 12, color: '#10B981' },
    { name: 'Info Disclosure', value: 28, color: '#3B82F6' },
    { name: 'DoS', value: 8, color: '#8B5CF6' },
    { name: 'Elevation', value: 10, color: '#EC4899' }
  ];

  const activityLog = [
    { time: '15 min ago', action: 'Completed requirement analysis for E-Commerce Platform', type: 'success' },
    { time: '2 hours ago', action: 'STRIDE analysis finished for Healthcare Portal', type: 'success' },
    { time: '5 hours ago', action: 'Critical vulnerability detected in code review', type: 'warning' },
    { time: '1 day ago', action: 'Security report generated for Payment Gateway', type: 'info' }
  ];

  const notifications = [
    { id: 1, title: 'New Project Created', message: 'Healthcare Portal project initialized', time: '30 min ago', type: 'info' },
    { id: 2, title: 'Analysis Complete', message: 'STRIDE analysis finished successfully', time: '2 hours ago', type: 'success' },
    { id: 3, title: 'High Severity Issue', message: 'SQL Injection found in UserService', time: '4 hours ago', type: 'warning' }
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
                  <div className="text-xs text-[#00B3B3]">Security Analyst Workspace</div>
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
                  onClick={() => setActiveView('workspace')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'workspace'
                      ? 'bg-[#00B3B3] text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Shield className="w-4 h-4 inline mr-2" />
                  Workspace
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Dialog open={showCreateProject} onOpenChange={setShowCreateProject}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0">
                    <PlusCircle className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Create Project</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#0A1F44] border-[#00B3B3]/20 max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-white text-2xl">Create New Project</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Initialize a new security assessment project
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 pt-4">
                    <div>
                      <Label className="text-white mb-2">Project Name *</Label>
                      <Input
                        value={newProjectName}
                        onChange={(e) => setNewProjectName(e.target.value)}
                        placeholder="e.g., E-Commerce Platform Security Assessment"
                        className="bg-white/5 border-[#00B3B3]/20 text-white mt-2"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2">Description (Optional)</Label>
                      <Textarea
                        value={newProjectDesc}
                        onChange={(e) => setNewProjectDesc(e.target.value)}
                        placeholder="Enter project description and objectives..."
                        className="bg-white/5 border-[#00B3B3]/20 text-white mt-2"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2">Project Domain</Label>
                      <Select value={newProjectDomain} onValueChange={setNewProjectDomain}>
                        <SelectTrigger className="bg-white/5 border-[#00B3B3]/20 text-white mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#0A1F44] border-[#00B3B3]/20">
                          <SelectItem value="web-application" className="text-white">Web Application</SelectItem>
                          <SelectItem value="mobile-application" className="text-white">Mobile Application</SelectItem>
                          <SelectItem value="api-service" className="text-white">API Service</SelectItem>
                          <SelectItem value="cloud-infrastructure" className="text-white">Cloud Infrastructure</SelectItem>
                          <SelectItem value="iot-device" className="text-white">IoT Device</SelectItem>
                          <SelectItem value="desktop-application" className="text-white">Desktop Application</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-white mb-2">Starting SDLC Phase</Label>
                      <Select value={newProjectPhase} onValueChange={(v) => setNewProjectPhase(v as any)}>
                        <SelectTrigger className="bg-white/5 border-[#00B3B3]/20 text-white mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#0A1F44] border-[#00B3B3]/20">
                          <SelectItem value="requirement" className="text-white">Requirement Analysis</SelectItem>
                          <SelectItem value="design" className="text-white">Design & Architecture</SelectItem>
                          <SelectItem value="development" className="text-white">Development & Code Review</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <Button
                        onClick={handleCreateProject}
                        disabled={!newProjectName}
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
                                notif.type === 'warning' ? 'bg-yellow-500' :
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
                  <div className="text-xs text-[#00B3B3]">Security Analyst</div>
                </div>
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center text-white font-semibold">
                  {user?.email?.charAt(0).toUpperCase() || 'S'}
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

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-8">
                {/* Weekly Activity */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <h2 className="text-xl font-semibold text-white mb-6">Weekly Analysis Activity</h2>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyActivity}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#00B3B3" opacity={0.1} />
                        <XAxis dataKey="day" stroke="#fff" fontSize={12} />
                        <YAxis stroke="#fff" fontSize={12} />
                        <RechartsTooltip
                          contentStyle={{ backgroundColor: '#0A1F44', border: '1px solid #00B3B3' }}
                          labelStyle={{ color: '#fff' }}
                        />
                        <Legend />
                        <Bar dataKey="threats" name="Threats Found" fill="#EF4444" />
                        <Bar dataKey="analyzed" name="Analyzed" fill="#00B3B3" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                {/* Security Posture */}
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

                {/* Projects List */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-white">Your Projects</h2>
                    <Button
                      size="sm"
                      onClick={() => setActiveView('workspace')}
                      className="bg-[#00B3B3]/20 text-[#00B3B3] hover:bg-[#00B3B3]/30 border-0"
                    >
                      View All
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {assignedProjects.map(project => (
                      <div
                        key={project.id}
                        onClick={() => {
                          setCurrentProjectId(project.id);
                          setActiveView('workspace');
                        }}
                        className="p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20 hover:border-[#00B3B3]/40 cursor-pointer transition-all"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="text-white font-semibold mb-1">{project.name}</h3>
                            <p className="text-sm text-gray-400 line-clamp-2">{project.description}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Badge className={
                            project.currentPhase === 'requirement' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                            project.currentPhase === 'design' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                            'bg-purple-500/20 text-purple-400 border-purple-500/30'
                          }>
                            {project.currentPhase}
                          </Badge>
                          <Badge className="bg-[#00B3B3]/20 text-[#00B3B3] border-[#00B3B3]/30">
                            <Calendar className="w-3 h-3 mr-1" />
                            {project.createdAt}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                {/* Threat Distribution */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <h2 className="text-xl font-semibold text-white mb-6">Threat Categories</h2>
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

                {/* Activity Log */}
                <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                  <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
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
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {/* Workspace View */}
        {activeView === 'workspace' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Security Analysis Workspace</h1>
                <p className="text-gray-400">Comprehensive security assessment across all SDLC phases</p>
              </div>
              {currentProjectId && (
                <Badge className="bg-[#00B3B3]/20 text-[#00B3B3] border-[#00B3B3]/30 text-base px-4 py-2">
                  <FolderOpen className="w-4 h-4 mr-2" />
                  Active Project
                </Badge>
              )}
            </div>

            {currentProjectId ? (
              <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <Tabs value={activeWorkspace} onValueChange={(v) => setActiveWorkspace(v as any)} className="w-full">
                  <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-[#00B3B3]/20 mb-8">
                    <TabsTrigger 
                      value="requirements" 
                      className="data-[state=active]:bg-[#00B3B3] data-[state=active]:text-white"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Requirements
                    </TabsTrigger>
                    <TabsTrigger 
                      value="design"
                      className="data-[state=active]:bg-[#00B3B3] data-[state=active]:text-white"
                    >
                      <Package className="w-4 h-4 mr-2" />
                      Design
                    </TabsTrigger>
                    <TabsTrigger 
                      value="code-review"
                      className="data-[state=active]:bg-[#00B3B3] data-[state=active]:text-white"
                    >
                      <Code className="w-4 h-4 mr-2" />
                      Code Review
                    </TabsTrigger>
                    <TabsTrigger 
                      value="report"
                      className="data-[state=active]:bg-[#00B3B3] data-[state=active]:text-white"
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Report
                    </TabsTrigger>
                  </TabsList>

                  {/* Requirements Analysis */}
                  <TabsContent value="requirements">
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-semibold text-white mb-2">Requirement Analysis</h2>
                        <p className="text-gray-400">Capture and analyze security requirements for the project</p>
                      </div>

                      <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                        <h3 className="text-lg font-semibold text-white mb-6">Project Requirements Input</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                            <div className="flex items-center gap-3">
                              <Lock className="w-5 h-5 text-[#00B3B3]" />
                              <Label className="text-white">User Authentication Required</Label>
                            </div>
                            <Switch checked={authentication} onCheckedChange={setAuthentication} />
                          </div>

                          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                            <div className="flex items-center gap-3">
                              <Database className="w-5 h-5 text-[#00B3B3]" />
                              <Label className="text-white">Sensitive Data Storage</Label>
                            </div>
                            <Switch checked={sensitiveData} onCheckedChange={setSensitiveData} />
                          </div>

                          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                            <div className="flex items-center gap-3">
                              <Shield className="w-5 h-5 text-[#00B3B3]" />
                              <Label className="text-white">Data Encryption Required</Label>
                            </div>
                            <Switch checked={encryption} onCheckedChange={setEncryption} />
                          </div>

                          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                            <div className="flex items-center gap-3">
                              <Server className="w-5 h-5 text-[#00B3B3]" />
                              <Label className="text-white">Database Storage</Label>
                            </div>
                            <Switch checked={dataStorage} onCheckedChange={setDataStorage} />
                          </div>

                          <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20 md:col-span-2">
                            <div className="flex items-center gap-3">
                              <Globe className="w-5 h-5 text-[#00B3B3]" />
                              <Label className="text-white">Third-Party API Integration</Label>
                            </div>
                            <Switch checked={thirdPartyAPIs} onCheckedChange={setThirdPartyAPIs} />
                          </div>
                        </div>

                        <div className="mb-6">
                          <Label className="text-white mb-3 text-lg">Compliance Requirements</Label>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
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
                              id="analyst-file-upload"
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
                                    onClick={() => document.getElementById('analyst-file-upload')?.click()}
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

                        {/* Requirements Text Input */}
                        <div className="mt-6">
                          <Label className="text-white mb-3 text-lg">Requirements Document Text</Label>
                          <p className="text-gray-400 text-sm mb-3">
                            Paste or type your project requirements below for AI-powered security analysis
                          </p>
                          <Textarea
                            value={requirementsText}
                            onChange={(e) => setRequirementsText(e.target.value)}
                            placeholder="Example requirements:
- The system should provide user authentication
- User passwords will be stored in the database  
- The system may allow API access to external systems
- Data will be stored on cloud servers"
                            className="bg-white/5 border-[#00B3B3]/20 text-white min-h-[200px] font-mono text-sm"
                          />
                        </div>

                        <Button
                          onClick={handleRequirementAnalysis}
                          disabled={analyzingRequirements || !requirementsText.trim()}
                          size="lg"
                          className="w-full bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0 mt-6"
                        >
                          {analyzingRequirements ? (
                            <>
                              <Brain className="w-5 h-5 mr-2 animate-pulse" />
                              Analyzing Security Risks...
                            </>
                          ) : (
                            <>
                              <Brain className="w-5 h-5 mr-2" />
                              Run Security Risk Analysis
                            </>
                          )}
                        </Button>
                      </Card>

                      <AnimatePresence>
                        {showRequirementAnalysis && requirementsText && (
                          <RequirementAnalysisReport
                            requirementsText={requirementsText}
                            onClose={() => setShowRequirementAnalysis(false)}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  </TabsContent>

                  {/* Design Threat Modeling */}
                  <TabsContent value="design">
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-semibold text-white mb-2">Design & Threat Modeling</h2>
                        <p className="text-gray-400">Analyze architecture and identify potential security threats using STRIDE methodology</p>
                      </div>

                      {/* Smart Risk Warning */}
                      {!requirementsCompleted && (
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
                                Requirements Analysis has not been completed. This increases design phase risk calculations.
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

                      <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                        <h3 className="text-lg font-semibold text-white mb-6">Architecture Upload</h3>
                        <div className="border-2 border-dashed border-[#00B3B3]/30 rounded-lg p-12 text-center bg-white/5">
                          {!architectureUploaded ? (
                            <div>
                              <div className="w-20 h-20 rounded-full bg-[#00B3B3]/10 flex items-center justify-center mx-auto mb-4">
                                <Upload className="w-10 h-10 text-[#00B3B3]" />
                              </div>
                              <h3 className="text-xl font-semibold text-white mb-2">Upload Architecture Diagram</h3>
                              <p className="text-gray-400 mb-6">Supported formats: PNG, JPG, PDF, SVG, Visio</p>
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
                      </Card>

                      {architectureUploaded && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                          <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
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
                          </Card>

                          <Button
                            onClick={handleThreatAnalysis}
                            disabled={analyzingThreats}
                            size="lg"
                            className="w-full bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
                          >
                            {analyzingThreats ? (
                              <>
                                <Brain className="w-5 h-5 mr-2 animate-pulse" />
                                Running STRIDE Threat Analysis...
                              </>
                            ) : (
                              <>
                                <Shield className="w-5 h-5 mr-2" />
                                Run Threat Modeling Analysis
                              </>
                            )}
                          </Button>
                        </motion.div>
                      )}

                      <AnimatePresence>
                        {showThreatAnalysis && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                          >
                            <Card className="p-8 bg-gradient-to-br from-red-500/10 to-[#0A1F44]/10 border border-red-500/30">
                              <div className="flex items-center justify-between mb-4">
                                <div>
                                  <h3 className="text-2xl font-semibold text-white mb-2">STRIDE Threat Analysis</h3>
                                  {!requirementsCompleted && (
                                    <div className="flex items-center gap-2 text-yellow-500 text-sm">
                                      <AlertTriangle className="w-4 h-4" />
                                      <span>Risk multiplier applied: 1.3x</span>
                                    </div>
                                  )}
                                </div>
                                <div className="text-right">
                                  <div className="text-5xl font-bold text-red-400">
                                    {!requirementsCompleted ? Math.min(100, Math.round(82 * 1.3)) : 82}/100
                                  </div>
                                  {!requirementsCompleted && (
                                    <p className="text-xs text-gray-400 mt-1">Base: 82 × 1.3</p>
                                  )}
                                </div>
                              </div>
                              <Progress value={!requirementsCompleted ? Math.min(100, Math.round(82 * 1.3)) : 82} className="h-4 mb-4" />
                              <p className="text-gray-400">
                                {!requirementsCompleted ? 'Elevated' : 'High'} Risk - {threats.length} threats identified across all components
                              </p>
                            </Card>

                            <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                              <h3 className="text-lg font-semibold text-white mb-4">Identified Threats</h3>
                              <div className="space-y-4">
                                {threats.map(threat => (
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
                                          <div className="flex items-center gap-3 mt-1">
                                            <p className="text-xs text-gray-400">Component: {threat.component}</p>
                                            <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                                              {threat.cwe}
                                            </Badge>
                                          </div>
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
                            </Card>

                            <Button
                              variant="outline"
                              size="lg"
                              className="w-full border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
                            >
                              <Download className="w-5 h-5 mr-2" />
                              Download Threat Modeling Report
                            </Button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </TabsContent>

                  {/* Code Review */}
                  <TabsContent value="code-review">
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-semibold text-white mb-2">Code Security Review</h2>
                        <p className="text-gray-400">Upload and analyze source code for security vulnerabilities and quality issues</p>
                      </div>

                      {/* Smart Risk Warning */}
                      {(!requirementsCompleted || !designCompleted) && (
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
                                Previous phase(s) have not been completed. This significantly increases code review risk calculations.
                              </p>
                              <div className="bg-red-500/5 border border-red-500/30 rounded-lg p-4 space-y-3">
                                <div>
                                  <p className="text-sm text-red-400 font-medium mb-2">🧮 Smart Risk Algorithm Active:</p>
                                  {!requirementsCompleted && (
                                    <p className="text-sm text-gray-300 mb-1">
                                      • <strong className="text-red-400">Requirements Risk Multiplier: 1.3x</strong> - Missing security requirements context
                                    </p>
                                  )}
                                  {!designCompleted && (
                                    <p className="text-sm text-gray-300">
                                      • <strong className="text-red-400">Design Risk Multiplier: 1.25x</strong> - Missing threat model and architecture security analysis
                                    </p>
                                  )}
                                </div>
                                {!requirementsCompleted && !designCompleted && (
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

                      <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                        <h3 className="text-lg font-semibold text-white mb-6">Source Code Input</h3>
                        
                        {/* Language Selector */}
                        <div className="mb-4">
                          <Label className="text-white mb-2">Programming Language</Label>
                          <Select value={codeLanguage} onValueChange={setCodeLanguage}>
                            <SelectTrigger className="bg-white/5 border-[#00B3B3]/20 text-white mt-2">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#0A1F44] border-[#00B3B3]/20">
                              <SelectItem value="javascript" className="text-white">JavaScript</SelectItem>
                              <SelectItem value="typescript" className="text-white">TypeScript</SelectItem>
                              <SelectItem value="python" className="text-white">Python</SelectItem>
                              <SelectItem value="java" className="text-white">Java</SelectItem>
                              <SelectItem value="csharp" className="text-white">C#</SelectItem>
                              <SelectItem value="php" className="text-white">PHP</SelectItem>
                              <SelectItem value="ruby" className="text-white">Ruby</SelectItem>
                              <SelectItem value="go" className="text-white">Go</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Code Input */}
                        <div className="mb-4">
                          <Label className="text-white mb-2">Paste Source Code</Label>
                          <p className="text-gray-400 text-sm mb-3">
                            Paste your source code below for AI-powered security analysis
                          </p>
                          <Textarea
                            value={sourceCode}
                            onChange={(e) => setSourceCode(e.target.value)}
                            placeholder={`Example code:
const express = require('express');
const app = express();

app.post('/api/users', (req, res) => {
  const query = "SELECT * FROM users WHERE id = " + req.body.id;
  db.query(query, (err, result) => {
    res.json(result);
  });
});`}
                            className="bg-[#1e1e1e] border-[#00B3B3]/20 text-gray-300 font-mono text-sm min-h-[300px]"
                          />
                        </div>

                        <Button
                          onClick={handleCodeAnalysis}
                          disabled={analyzingCode || !sourceCode.trim()}
                          size="lg"
                          className="w-full bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
                        >
                          {analyzingCode ? (
                            <>
                              <Brain className="w-5 h-5 mr-2 animate-pulse" />
                              Analyzing Code Security...
                            </>
                          ) : (
                            <>
                              <Shield className="w-5 h-5 mr-2" />
                              Run Security Analysis
                            </>
                          )}
                        </Button>
                      </Card>

                      <AnimatePresence>
                        {showCodeAnalysis && sourceCode && (
                          <CodeReviewReport
                            sourceCode={sourceCode}
                            language={codeLanguage}
                            onClose={() => setShowCodeAnalysis(false)}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  </TabsContent>

                  {/* Security Score & Report */}
                  <TabsContent value="report">
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-semibold text-white mb-2">Security Score & Comprehensive Report</h2>
                        <p className="text-gray-400">Overall security assessment and downloadable reports</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="p-8 bg-gradient-to-br from-blue-500/10 to-[#0A1F44]/10 border border-blue-500/30 text-center">
                          <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                            <FileText className="w-8 h-8 text-blue-400" />
                          </div>
                          <div className="text-4xl font-bold text-blue-400 mb-2">73</div>
                          <p className="text-white font-semibold mb-1">Requirements</p>
                          <p className="text-gray-400 text-sm">Risk Score</p>
                        </Card>

                        <Card className="p-8 bg-gradient-to-br from-red-500/10 to-[#0A1F44]/10 border border-red-500/30 text-center">
                          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
                            <Shield className="w-8 h-8 text-red-400" />
                          </div>
                          <div className="text-4xl font-bold text-red-400 mb-2">82</div>
                          <p className="text-white font-semibold mb-1">Design Threats</p>
                          <p className="text-gray-400 text-sm">Risk Score</p>
                        </Card>

                        <Card className="p-8 bg-gradient-to-br from-orange-500/10 to-[#0A1F44]/10 border border-orange-500/30 text-center">
                          <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-4">
                            <Code className="w-8 h-8 text-orange-400" />
                          </div>
                          <div className="text-4xl font-bold text-orange-400 mb-2">68</div>
                          <p className="text-white font-semibold mb-1">Code Security</p>
                          <p className="text-gray-400 text-sm">Risk Score</p>
                        </Card>
                      </div>

                      <Card className="p-8 bg-gradient-to-br from-[#00B3B3]/10 to-[#0A1F44]/10 border border-[#00B3B3]/30">
                        <div className="text-center mb-8">
                          <h3 className="text-3xl font-bold text-white mb-2">Overall Security Score</h3>
                          <div className="text-7xl font-bold text-[#00B3B3] mb-4">74</div>
                          <Progress value={74} className="h-4 max-w-md mx-auto mb-4" />
                          <p className="text-gray-400">Medium Risk Level - Improvements recommended</p>
                        </div>
                      </Card>

                      <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                        <h3 className="text-lg font-semibold text-white mb-6">Security Posture Overview</h3>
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

                      <Card className="p-6 bg-white/5 border-[#00B3B3]/20">
                        <h3 className="text-lg font-semibold text-white mb-6">Available Reports</h3>
                        <div className="space-y-3">
                          {[
                            { name: 'Requirement Analysis Report', icon: FileText, available: showRequirementAnalysis },
                            { name: 'STRIDE Threat Modeling Report', icon: Shield, available: showThreatAnalysis },
                            { name: 'Code Security Review Report', icon: Code, available: showCodeAnalysis },
                            { name: 'Comprehensive Security Report', icon: BarChart3, available: showRequirementAnalysis && showThreatAnalysis && showCodeAnalysis }
                          ].map((report, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-[#00B3B3]/20">
                              <div className="flex items-center gap-3">
                                <report.icon className="w-5 h-5 text-[#00B3B3]" />
                                <span className="text-white">{report.name}</span>
                              </div>
                              <Button
                                disabled={!report.available}
                                variant="outline"
                                size="sm"
                                className="border-[#00B3B3]/50 text-[#00B3B3]"
                              >
                                <Download className="w-4 h-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          ))}
                        </div>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </Card>
            ) : (
              <Card className="p-16 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-[#00B3B3]/10 flex items-center justify-center mx-auto mb-6">
                    <FolderOpen className="w-12 h-12 text-[#00B3B3]" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">No Project Selected</h3>
                  <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    Create a new project or select an existing one to begin security analysis
                  </p>
                  <Button
                    onClick={() => setShowCreateProject(true)}
                    size="lg"
                    className="bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
                  >
                    <PlusCircle className="w-5 h-5 mr-2" />
                    Create New Project
                  </Button>
                </div>
              </Card>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
