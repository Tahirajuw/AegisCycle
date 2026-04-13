import React, { createContext, useContext, useState, ReactNode } from 'react';

export type ProjectPhase = 'requirement' | 'design' | 'development' | 'completed';

export interface Project {
  id: string;
  name: string;
  description: string;
  currentPhase: ProjectPhase;
  requirementData?: {
    authentication: boolean;
    sensitiveData: boolean;
    encryption: boolean;
    compliance: string[];
    aiAnalysis?: {
      riskScore: number;
      missingRequirements: string[];
      securityChecklist: string[];
    };
  };
  designData?: {
    architectureUploaded: boolean;
    components: Array<{
      name: string;
      type: 'API' | 'Database' | 'Client' | 'Server';
    }>;
    threats?: Array<{
      id: string;
      category: string;
      description: string;
      severity: 'High' | 'Medium' | 'Low';
      mitigation: string;
    }>;
    riskScore?: number;
  };
  validationData?: {
    weaknesses: string[];
    controls: string[];
    riskDashboard: {
      overall: number;
      categories: Array<{ name: string; score: number }>;
    };
  };
  createdAt: string;
  assignedTo?: string;
}

interface AppContextType {
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  getProjectById: (id: string) => Project | undefined;
  currentProjectId: string | null;
  setCurrentProjectId: (id: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'E-Commerce Platform Security',
      description: 'Secure design for payment processing system',
      currentPhase: 'design',
      requirementData: {
        authentication: true,
        sensitiveData: true,
        encryption: true,
        compliance: ['PCI-DSS', 'OWASP'],
        aiAnalysis: {
          riskScore: 78,
          missingRequirements: [
            'Multi-factor authentication specification',
            'Session timeout configuration',
            'Rate limiting requirements'
          ],
          securityChecklist: [
            'Authentication mechanism defined',
            'Encryption standards specified',
            'Compliance requirements documented'
          ]
        }
      },
      createdAt: '2026-02-15',
      assignedTo: 'Security Team A'
    },
    {
      id: '2',
      name: 'Healthcare Portal',
      description: 'HIPAA-compliant patient management system',
      currentPhase: 'requirement',
      createdAt: '2026-02-18',
      assignedTo: 'Security Team B'
    }
  ]);

  const addProject = (project: Project) => {
    setProjects(prev => [...prev, project]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const getProjectById = (id: string) => {
    return projects.find(p => p.id === id);
  };

  return (
    <AppContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        getProjectById,
        currentProjectId,
        setCurrentProjectId
      }}
    >
      {children}
    </AppContext.Provider>
  );
};