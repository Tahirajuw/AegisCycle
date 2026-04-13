import { useState } from 'react';
import { AlertTriangle, Shield, Download, CheckCircle2, XCircle, FileText } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface Ambiguity {
  id: string;
  statement: string;
  line: number;
  issue: string;
}

interface Vulnerability {
  id: string;
  statement: string;
  line: number;
  severity: 'high' | 'medium' | 'low';
  type: string;
}

interface RequirementAnalysisReportProps {
  requirementsText: string;
  onClose?: () => void;
}

export function RequirementAnalysisReport({ requirementsText, onClose }: RequirementAnalysisReportProps) {
  // Simulate AI analysis - detect ambiguous statements and vulnerabilities
  const analyzeRequirements = (text: string) => {
    const lines = text.split('\n');
    const ambiguities: Ambiguity[] = [];
    const vulnerabilities: Vulnerability[] = [];

    lines.forEach((line, index) => {
      const lowerLine = line.toLowerCase();
      
      // Detect ambiguous statements
      if (lowerLine.includes('should') || lowerLine.includes('may') || lowerLine.includes('might')) {
        ambiguities.push({
          id: `amb-${index}`,
          statement: line,
          line: index + 1,
          issue: 'Ambiguous requirement - use "must" or "shall" for mandatory requirements'
        });
      }

      // Detect security vulnerabilities
      if (lowerLine.includes('password') && !lowerLine.includes('encrypt') && !lowerLine.includes('hash')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          statement: line,
          line: index + 1,
          severity: 'high',
          type: 'Missing encryption requirement for passwords'
        });
      }

      if (lowerLine.includes('api') && !lowerLine.includes('authentication') && !lowerLine.includes('auth')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          statement: line,
          line: index + 1,
          severity: 'high',
          type: 'Missing authentication requirement for API'
        });
      }

      if (lowerLine.includes('data') && lowerLine.includes('store') && !lowerLine.includes('encrypt')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          statement: line,
          line: index + 1,
          severity: 'medium',
          type: 'Missing data encryption requirement'
        });
      }

      if (lowerLine.includes('user input') && !lowerLine.includes('validat') && !lowerLine.includes('sanitiz')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          statement: line,
          line: index + 1,
          severity: 'high',
          type: 'Missing input validation requirement'
        });
      }
    });

    return { ambiguities, vulnerabilities };
  };

  const { ambiguities, vulnerabilities } = analyzeRequirements(requirementsText);
  const totalIssues = ambiguities.length + vulnerabilities.length;

  const handleDownloadReport = () => {
    const reportContent = generateReportContent();
    const blob = new Blob([reportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `requirement-analysis-report-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Report downloaded successfully');
  };

  const generateReportContent = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Requirement Analysis Report</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px;
      background: #f5f5f5;
    }
    .header {
      background: linear-gradient(135deg, #0A1F44 0%, #00B3B3 100%);
      color: white;
      padding: 30px;
      border-radius: 8px;
      margin-bottom: 30px;
    }
    .header h1 {
      margin: 0 0 10px 0;
      font-size: 32px;
    }
    .header p {
      margin: 0;
      opacity: 0.9;
    }
    .summary {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .section {
      background: white;
      padding: 25px;
      border-radius: 8px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .section h2 {
      color: #0A1F44;
      margin-top: 0;
      padding-bottom: 10px;
      border-bottom: 2px solid #00B3B3;
    }
    .issue-item {
      padding: 15px;
      margin: 10px 0;
      border-left: 4px solid #dc2626;
      background: #fef2f2;
      border-radius: 4px;
    }
    .ambiguity {
      text-decoration: underline;
      text-decoration-color: #dc2626;
      text-decoration-thickness: 2px;
      color: #991b1b;
      font-weight: 500;
    }
    .vulnerability {
      background: #fee2e2;
      border-color: #dc2626;
      padding: 2px 4px;
      border-radius: 2px;
      text-decoration: underline;
      text-decoration-color: #dc2626;
    }
    .severity-high { color: #dc2626; }
    .severity-medium { color: #ea580c; }
    .severity-low { color: #ca8a04; }
    .line-number {
      display: inline-block;
      background: #0A1F44;
      color: white;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
      margin-right: 10px;
    }
    .footer {
      text-align: center;
      margin-top: 40px;
      padding: 20px;
      color: #666;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🛡️ Security Requirement Analysis Report</h1>
    <p>Generated: ${new Date().toLocaleString()}</p>
    <p>Platform: AegisCycle AI - Secure SDLC</p>
  </div>

  <div class="summary">
    <h3>Analysis Summary</h3>
    <p><strong>Total Issues Found:</strong> ${totalIssues}</p>
    <p><strong>Ambiguous Statements:</strong> ${ambiguities.length}</p>
    <p><strong>Security Vulnerabilities:</strong> ${vulnerabilities.length}</p>
  </div>

  <div class="section">
    <h2>📋 Analyzed Requirements</h2>
    <pre style="white-space: pre-wrap; line-height: 1.6;">${requirementsText}</pre>
  </div>

  ${ambiguities.length > 0 ? `
  <div class="section">
    <h2>⚠️ Ambiguous Statements Detected (${ambiguities.length})</h2>
    ${ambiguities.map(amb => `
      <div class="issue-item">
        <span class="line-number">Line ${amb.line}</span>
        <p class="ambiguity">${amb.statement}</p>
        <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">
          <strong>Issue:</strong> ${amb.issue}
        </p>
      </div>
    `).join('')}
  </div>
  ` : ''}

  ${vulnerabilities.length > 0 ? `
  <div class="section">
    <h2>🔴 Security Vulnerabilities Detected (${vulnerabilities.length})</h2>
    ${vulnerabilities.map(vuln => `
      <div class="issue-item">
        <span class="line-number">Line ${vuln.line}</span>
        <span class="severity-${vuln.severity}" style="font-weight: bold; margin-left: 10px;">
          ${vuln.severity.toUpperCase()} SEVERITY
        </span>
        <p class="vulnerability">${vuln.statement}</p>
        <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">
          <strong>Vulnerability:</strong> ${vuln.type}
        </p>
      </div>
    `).join('')}
  </div>
  ` : ''}

  <div class="footer">
    <p>AegisCycle AI - Secure SDLC Platform © ${new Date().getFullYear()}</p>
    <p>This report was automatically generated by AI-powered security analysis</p>
  </div>
</body>
</html>
    `;
  };

  const getRecommendations = () => {
    const recommendations: string[] = [];

    if (ambiguities.length > 0) {
      recommendations.push('Replace ambiguous terms (should, may, might) with "must" or "shall" for mandatory requirements');
      recommendations.push('Use "can" or "may" only for optional features, and clearly mark them as optional');
      recommendations.push('Define clear acceptance criteria for each requirement');
    }

    if (vulnerabilities.some(v => v.type.includes('password'))) {
      recommendations.push('Add requirement: "All passwords must be hashed using bcrypt or Argon2 with minimum 10 salt rounds"');
      recommendations.push('Specify password complexity requirements (minimum length, character types)');
    }

    if (vulnerabilities.some(v => v.type.includes('authentication'))) {
      recommendations.push('Add requirement: "All API endpoints must require JWT-based authentication"');
      recommendations.push('Implement rate limiting to prevent brute force attacks');
    }

    if (vulnerabilities.some(v => v.type.includes('encryption'))) {
      recommendations.push('Add requirement: "All sensitive data must be encrypted at rest using AES-256"');
      recommendations.push('Implement TLS 1.3 for data in transit');
    }

    if (vulnerabilities.some(v => v.type.includes('input validation'))) {
      recommendations.push('Add requirement: "All user inputs must be validated and sanitized before processing"');
      recommendations.push('Implement allowlist-based validation for all input fields');
      recommendations.push('Add CSRF protection for all state-changing operations');
    }

    return recommendations;
  };

  const recommendations = getRecommendations();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Report Header */}
      <Card className="p-6 bg-gradient-to-r from-[#0A1F44] to-[#0A1F44]/90 border-[#00B3B3]/30">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-[#00B3B3]" />
              <h2 className="text-2xl font-bold text-white">Security Requirement Analysis Report</h2>
            </div>
            <p className="text-gray-300">Generated: {new Date().toLocaleString()}</p>
          </div>
          {onClose && (
            <Button
              onClick={onClose}
              variant="ghost"
              className="text-white hover:bg-white/10"
            >
              ✕
            </Button>
          )}
        </div>
      </Card>

      {/* Summary Card */}
      <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
        <h3 className="text-xl font-semibold text-white mb-4">Analysis Summary</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20">
            <p className="text-sm text-gray-400 mb-1">Total Issues</p>
            <p className="text-3xl font-bold text-red-400">{totalIssues}</p>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20">
            <p className="text-sm text-gray-400 mb-1">Ambiguous Statements</p>
            <p className="text-3xl font-bold text-yellow-400">{ambiguities.length}</p>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20">
            <p className="text-sm text-gray-400 mb-1">Vulnerabilities</p>
            <p className="text-3xl font-bold text-orange-400">{vulnerabilities.length}</p>
          </div>
        </div>
      </Card>

      {/* Analyzed Requirements */}
      <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-[#00B3B3]" />
          <h3 className="text-xl font-semibold text-white">Analyzed Requirements</h3>
        </div>
        <div className="bg-[#0A1F44]/50 p-4 rounded-lg border border-[#00B3B3]/10">
          <pre className="text-gray-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">
            {requirementsText}
          </pre>
        </div>
      </Card>

      {/* Ambiguous Statements */}
      {ambiguities.length > 0 && (
        <Card className="p-6 bg-white/5 backdrop-blur-sm border-yellow-500/30">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <h3 className="text-xl font-semibold text-white">
              Ambiguous Statements Detected ({ambiguities.length})
            </h3>
          </div>
          <div className="space-y-3">
            {ambiguities.map((amb) => (
              <div
                key={amb.id}
                className="p-4 rounded-lg bg-yellow-500/5 border-l-4 border-yellow-500"
              >
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="bg-[#0A1F44] text-yellow-400 border-yellow-500">
                    Line {amb.line}
                  </Badge>
                  <div className="flex-1">
                    <p className="text-gray-300 mb-2">
                      <span className="underline decoration-red-500 decoration-2 text-red-400 font-medium">
                        {amb.statement}
                      </span>
                    </p>
                    <p className="text-sm text-gray-400">
                      <strong className="text-yellow-400">Issue:</strong> {amb.issue}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Security Vulnerabilities */}
      {vulnerabilities.length > 0 && (
        <Card className="p-6 bg-white/5 backdrop-blur-sm border-red-500/30">
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="w-5 h-5 text-red-400" />
            <h3 className="text-xl font-semibold text-white">
              Security Vulnerabilities Detected ({vulnerabilities.length})
            </h3>
          </div>
          <div className="space-y-3">
            {vulnerabilities.map((vuln) => (
              <div
                key={vuln.id}
                className="p-4 rounded-lg bg-red-500/5 border-l-4 border-red-500"
              >
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="bg-[#0A1F44] text-red-400 border-red-500">
                    Line {vuln.line}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`
                      ${vuln.severity === 'high' ? 'bg-red-500/20 text-red-400 border-red-500' : ''}
                      ${vuln.severity === 'medium' ? 'bg-orange-500/20 text-orange-400 border-orange-500' : ''}
                      ${vuln.severity === 'low' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500' : ''}
                    `}
                  >
                    {vuln.severity.toUpperCase()}
                  </Badge>
                  <div className="flex-1">
                    <p className="text-gray-300 mb-2">
                      <span className="bg-red-500/10 px-1 rounded underline decoration-red-500 decoration-2 text-red-400 font-medium">
                        {vuln.statement}
                      </span>
                    </p>
                    <p className="text-sm text-gray-400">
                      <strong className="text-red-400">Vulnerability:</strong> {vuln.type}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Download Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleDownloadReport}
          className="bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 hover:from-[#00B3B3]/90 hover:to-[#00B3B3]/70 text-white"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Report
        </Button>
      </div>

      {/* Recommendations Section */}
      {recommendations.length > 0 && (
        <Card className="p-6 bg-gradient-to-br from-[#00B3B3]/10 to-[#00B3B3]/5 border-[#00B3B3]/30">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-[#00B3B3]" />
            <h3 className="text-xl font-semibold text-white">Recommendations</h3>
          </div>
          <div className="space-y-2">
            {recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#00B3B3]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#00B3B3] text-sm font-semibold">{index + 1}</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </motion.div>
  );
}
