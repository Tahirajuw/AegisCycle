import { useState } from 'react';
import { AlertTriangle, Shield, Download, CheckCircle2, XCircle, Code, Bug } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface Vulnerability {
  id: string;
  line: number;
  code: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  description: string;
  cwe: string;
}

interface CodeReviewReportProps {
  sourceCode: string;
  language?: string;
  onClose?: () => void;
}

export function CodeReviewReport({ sourceCode, language = 'javascript', onClose }: CodeReviewReportProps) {
  // Simulate AI code analysis - detect vulnerabilities
  const analyzeCode = (code: string) => {
    const lines = code.split('\n');
    const vulnerabilities: Vulnerability[] = [];

    lines.forEach((line, index) => {
      const lowerLine = line.toLowerCase();
      const trimmedLine = line.trim();

      // SQL Injection
      if ((lowerLine.includes('query') || lowerLine.includes('sql')) && 
          (lowerLine.includes('+') || lowerLine.includes('${') || lowerLine.includes('concat'))) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          line: index + 1,
          code: trimmedLine,
          severity: 'critical',
          type: 'SQL Injection',
          description: 'Potential SQL injection vulnerability detected. User input appears to be concatenated directly into SQL query.',
          cwe: 'CWE-89'
        });
      }

      // XSS
      if ((lowerLine.includes('innerhtml') || lowerLine.includes('dangerouslysetinnerhtml')) &&
          !lowerLine.includes('sanitize') && !lowerLine.includes('escape')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          line: index + 1,
          code: trimmedLine,
          severity: 'high',
          type: 'Cross-Site Scripting (XSS)',
          description: 'Potential XSS vulnerability. User input inserted into DOM without sanitization.',
          cwe: 'CWE-79'
        });
      }

      // Hardcoded credentials
      if ((lowerLine.includes('password') || lowerLine.includes('apikey') || lowerLine.includes('secret')) &&
          (lowerLine.includes('=') && !lowerLine.includes('process.env') && !lowerLine.includes('getenv'))) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          line: index + 1,
          code: trimmedLine,
          severity: 'critical',
          type: 'Hardcoded Credentials',
          description: 'Hardcoded credentials detected. Secrets should be stored in environment variables or secure vaults.',
          cwe: 'CWE-798'
        });
      }

      // eval() usage
      if (lowerLine.includes('eval(')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          line: index + 1,
          code: trimmedLine,
          severity: 'critical',
          type: 'Code Injection',
          description: 'Usage of eval() detected. This can lead to arbitrary code execution.',
          cwe: 'CWE-94'
        });
      }

      // Weak crypto
      if ((lowerLine.includes('md5') || lowerLine.includes('sha1')) && 
          !lowerLine.includes('//') && !lowerLine.includes('comment')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          line: index + 1,
          code: trimmedLine,
          severity: 'high',
          type: 'Weak Cryptography',
          description: 'Weak hashing algorithm detected (MD5/SHA1). Use SHA-256, bcrypt, or Argon2 instead.',
          cwe: 'CWE-327'
        });
      }

      // Path traversal
      if ((lowerLine.includes('readfile') || lowerLine.includes('fs.read')) &&
          lowerLine.includes('req.') && !lowerLine.includes('sanitize') && !lowerLine.includes('path.join')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          line: index + 1,
          code: trimmedLine,
          severity: 'high',
          type: 'Path Traversal',
          description: 'Potential path traversal vulnerability. User input used in file path without validation.',
          cwe: 'CWE-22'
        });
      }

      // SSRF
      if ((lowerLine.includes('fetch') || lowerLine.includes('axios') || lowerLine.includes('http.get')) &&
          (lowerLine.includes('req.') || lowerLine.includes('params.')) && !lowerLine.includes('whitelist')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          line: index + 1,
          code: trimmedLine,
          severity: 'high',
          type: 'Server-Side Request Forgery (SSRF)',
          description: 'Potential SSRF vulnerability. User input used in HTTP request without URL validation.',
          cwe: 'CWE-918'
        });
      }

      // Missing authentication check
      if ((lowerLine.includes('app.post') || lowerLine.includes('app.delete') || lowerLine.includes('app.put')) &&
          !lowerLine.includes('auth') && !lowerLine.includes('middleware')) {
        vulnerabilities.push({
          id: `vuln-${index}`,
          line: index + 1,
          code: trimmedLine,
          severity: 'medium',
          type: 'Missing Authentication',
          description: 'State-changing endpoint without apparent authentication check.',
          cwe: 'CWE-306'
        });
      }
    });

    return vulnerabilities;
  };

  const vulnerabilities = analyzeCode(sourceCode);
  const criticalCount = vulnerabilities.filter(v => v.severity === 'critical').length;
  const highCount = vulnerabilities.filter(v => v.severity === 'high').length;
  const mediumCount = vulnerabilities.filter(v => v.severity === 'medium').length;
  const lowCount = vulnerabilities.filter(v => v.severity === 'low').length;

  const handleDownloadReport = () => {
    const reportContent = generateReportContent();
    const blob = new Blob([reportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code-security-analysis-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Code analysis report downloaded');
  };

  const generateReportContent = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Code Security Analysis Report</title>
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
    .summary {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }
    .summary-item {
      text-align: center;
      padding: 15px;
      border-radius: 6px;
    }
    .critical { background: #fee2e2; color: #dc2626; }
    .high { background: #fed7aa; color: #ea580c; }
    .medium { background: #fef3c7; color: #ca8a04; }
    .low { background: #dbeafe; color: #2563eb; }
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
    .code-block {
      background: #1e1e1e;
      color: #d4d4d4;
      padding: 20px;
      border-radius: 6px;
      overflow-x: auto;
      font-family: 'Courier New', monospace;
      font-size: 14px;
      line-height: 1.6;
    }
    .vulnerability {
      padding: 20px;
      margin: 15px 0;
      border-left: 4px solid;
      background: white;
      border-radius: 4px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .vulnerability.critical { border-color: #dc2626; background: #fef2f2; }
    .vulnerability.high { border-color: #ea580c; background: #fff7ed; }
    .vulnerability.medium { border-color: #ca8a04; background: #fefce8; }
    .vulnerability.low { border-color: #2563eb; background: #eff6ff; }
    .vuln-code {
      background: #fee2e2;
      border: 1px solid #fca5a5;
      padding: 8px 12px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
      margin: 10px 0;
      text-decoration: underline;
      text-decoration-color: #dc2626;
      text-decoration-thickness: 2px;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      margin-right: 8px;
    }
    .footer {
      text-align: center;
      margin-top: 40px;
      padding: 20px;
      color: #666;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🔒 Code Security Analysis Report</h1>
    <p>Generated: ${new Date().toLocaleString()}</p>
    <p>Language: ${language.toUpperCase()} | Platform: AegisCycle AI</p>
  </div>

  <div class="summary">
    <div class="summary-item critical">
      <h3 style="margin: 0; font-size: 32px;">${criticalCount}</h3>
      <p style="margin: 5px 0 0 0;">Critical</p>
    </div>
    <div class="summary-item high">
      <h3 style="margin: 0; font-size: 32px;">${highCount}</h3>
      <p style="margin: 5px 0 0 0;">High</p>
    </div>
    <div class="summary-item medium">
      <h3 style="margin: 0; font-size: 32px;">${mediumCount}</h3>
      <p style="margin: 5px 0 0 0;">Medium</p>
    </div>
    <div class="summary-item low">
      <h3 style="margin: 0; font-size: 32px;">${lowCount}</h3>
      <p style="margin: 5px 0 0 0;">Low</p>
    </div>
  </div>

  <div class="section">
    <h2>📝 Analyzed Source Code</h2>
    <div class="code-block">${sourceCode.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
  </div>

  ${vulnerabilities.length > 0 ? `
  <div class="section">
    <h2>🚨 Vulnerabilities Detected (${vulnerabilities.length})</h2>
    ${vulnerabilities.map(vuln => `
      <div class="vulnerability ${vuln.severity}">
        <div>
          <span class="badge" style="background: #0A1F44; color: white;">Line ${vuln.line}</span>
          <span class="badge" style="background: ${
            vuln.severity === 'critical' ? '#dc2626' :
            vuln.severity === 'high' ? '#ea580c' :
            vuln.severity === 'medium' ? '#ca8a04' : '#2563eb'
          }; color: white;">${vuln.severity.toUpperCase()}</span>
          <span class="badge" style="background: #e5e7eb; color: #374151;">${vuln.cwe}</span>
        </div>
        <h4 style="margin: 10px 0; color: #1f2937;">${vuln.type}</h4>
        <div class="vuln-code">${vuln.code}</div>
        <p style="margin: 10px 0 0 0; color: #4b5563;">${vuln.description}</p>
      </div>
    `).join('')}
  </div>
  ` : '<div class="section"><p style="color: #10b981;">✅ No vulnerabilities detected!</p></div>'}

  <div class="footer">
    <p>AegisCycle AI - Secure SDLC Platform © ${new Date().getFullYear()}</p>
    <p>Powered by AI-driven static code analysis</p>
  </div>
</body>
</html>
    `;
  };

  const getRecommendations = () => {
    const recommendations: string[] = [];
    const vulnTypes = new Set(vulnerabilities.map(v => v.type));

    if (vulnTypes.has('SQL Injection')) {
      recommendations.push('Use parameterized queries or prepared statements instead of string concatenation');
      recommendations.push('Implement an ORM (Object-Relational Mapping) library like Prisma or Sequelize');
      recommendations.push('Validate and sanitize all user inputs before using in database queries');
    }

    if (vulnTypes.has('Cross-Site Scripting (XSS)')) {
      recommendations.push('Use textContent instead of innerHTML when displaying user content');
      recommendations.push('Implement Content Security Policy (CSP) headers');
      recommendations.push('Use a sanitization library like DOMPurify for any HTML content');
    }

    if (vulnTypes.has('Hardcoded Credentials')) {
      recommendations.push('Move all secrets to environment variables (.env files)');
      recommendations.push('Use a secrets management service like AWS Secrets Manager or HashiCorp Vault');
      recommendations.push('Never commit secrets to version control (.gitignore your .env files)');
    }

    if (vulnTypes.has('Code Injection')) {
      recommendations.push('Remove all uses of eval() - there are safer alternatives');
      recommendations.push('Use JSON.parse() for parsing JSON instead of eval()');
      recommendations.push('Implement strict input validation and use Function constructor if dynamic code is required');
    }

    if (vulnTypes.has('Weak Cryptography')) {
      recommendations.push('Replace MD5/SHA1 with SHA-256 or stronger algorithms');
      recommendations.push('For password hashing, use bcrypt, scrypt, or Argon2');
      recommendations.push('Implement key derivation functions (KDF) for encryption keys');
    }

    if (vulnTypes.has('Path Traversal')) {
      recommendations.push('Use path.join() and path.normalize() to handle file paths safely');
      recommendations.push('Implement allowlist-based validation for file names');
      recommendations.push('Never trust user input for file paths - validate against allowed directories');
    }

    if (vulnTypes.has('Server-Side Request Forgery (SSRF)')) {
      recommendations.push('Implement URL allowlist validation before making external requests');
      recommendations.push('Disable unnecessary protocols (file://, gopher://, etc.)');
      recommendations.push('Use network segmentation to limit what internal resources can be accessed');
    }

    if (vulnTypes.has('Missing Authentication')) {
      recommendations.push('Add authentication middleware to all state-changing endpoints');
      recommendations.push('Implement JWT-based authentication or session management');
      recommendations.push('Use role-based access control (RBAC) for authorization');
    }

    if (recommendations.length === 0 && vulnerabilities.length === 0) {
      recommendations.push('Continue following secure coding practices');
      recommendations.push('Regularly update dependencies to patch known vulnerabilities');
      recommendations.push('Implement automated security testing in CI/CD pipeline');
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
              <Code className="w-8 h-8 text-[#00B3B3]" />
              <h2 className="text-2xl font-bold text-white">Code Security Analysis Report</h2>
            </div>
            <p className="text-gray-300">Generated: {new Date().toLocaleString()}</p>
            <p className="text-gray-400 text-sm">Language: {language.toUpperCase()}</p>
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
        <h3 className="text-xl font-semibold text-white mb-4">Vulnerability Summary</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-gradient-to-br from-red-600/20 to-red-600/10 border border-red-600/30">
            <p className="text-sm text-gray-400 mb-1">Critical</p>
            <p className="text-3xl font-bold text-red-400">{criticalCount}</p>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-500/10 border border-orange-500/30">
            <p className="text-sm text-gray-400 mb-1">High</p>
            <p className="text-3xl font-bold text-orange-400">{highCount}</p>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 border border-yellow-500/30">
            <p className="text-sm text-gray-400 mb-1">Medium</p>
            <p className="text-3xl font-bold text-yellow-400">{mediumCount}</p>
          </div>
          <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-500/10 border border-blue-500/30">
            <p className="text-sm text-gray-400 mb-1">Low</p>
            <p className="text-3xl font-bold text-blue-400">{lowCount}</p>
          </div>
        </div>
      </Card>

      {/* Analyzed Code */}
      <Card className="p-6 bg-white/5 backdrop-blur-sm border-[#00B3B3]/20">
        <div className="flex items-center gap-2 mb-4">
          <Bug className="w-5 h-5 text-[#00B3B3]" />
          <h3 className="text-xl font-semibold text-white">Analyzed Source Code</h3>
        </div>
        <div className="bg-[#1e1e1e] p-4 rounded-lg border border-[#00B3B3]/10 overflow-x-auto">
          <pre className="text-gray-300 font-mono text-sm leading-relaxed">
            {sourceCode}
          </pre>
        </div>
      </Card>

      {/* Vulnerabilities */}
      {vulnerabilities.length > 0 ? (
        <Card className="p-6 bg-white/5 backdrop-blur-sm border-red-500/30">
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="w-5 h-5 text-red-400" />
            <h3 className="text-xl font-semibold text-white">
              Vulnerabilities Detected ({vulnerabilities.length})
            </h3>
          </div>
          <div className="space-y-4">
            {vulnerabilities.map((vuln) => (
              <div
                key={vuln.id}
                className={`p-4 rounded-lg border-l-4 ${
                  vuln.severity === 'critical' ? 'bg-red-600/5 border-red-600' :
                  vuln.severity === 'high' ? 'bg-orange-500/5 border-orange-500' :
                  vuln.severity === 'medium' ? 'bg-yellow-500/5 border-yellow-500' :
                  'bg-blue-500/5 border-blue-500'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="outline" className="bg-[#0A1F44] text-white border-[#00B3B3]">
                    Line {vuln.line}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`
                      ${vuln.severity === 'critical' ? 'bg-red-600/20 text-red-400 border-red-600' : ''}
                      ${vuln.severity === 'high' ? 'bg-orange-500/20 text-orange-400 border-orange-500' : ''}
                      ${vuln.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500' : ''}
                      ${vuln.severity === 'low' ? 'bg-blue-500/20 text-blue-400 border-blue-500' : ''}
                    `}
                  >
                    {vuln.severity.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className="bg-gray-700 text-gray-300 border-gray-600">
                    {vuln.cwe}
                  </Badge>
                </div>
                <h4 className="text-white font-semibold mb-2">{vuln.type}</h4>
                <div className="bg-red-500/10 border border-red-500/30 p-3 rounded mb-3">
                  <code className="text-red-400 text-sm font-mono underline decoration-red-500 decoration-2">
                    {vuln.code}
                  </code>
                </div>
                <p className="text-gray-400 text-sm">{vuln.description}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <Card className="p-6 bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/30">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-green-400" />
            <div>
              <h3 className="text-xl font-semibold text-white">No Vulnerabilities Detected!</h3>
              <p className="text-gray-400 text-sm mt-1">Your code passed the security analysis</p>
            </div>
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
            <Shield className="w-5 h-5 text-[#00B3B3]" />
            <h3 className="text-xl font-semibold text-white">Security Recommendations</h3>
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
