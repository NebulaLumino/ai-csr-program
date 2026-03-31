'use client';

import { useState } from 'react';

const ACCENT = 'hsl(165, 70%, 45%)';
const SYSTEM_PROMPT = `You are an expert in corporate social responsibility and stakeholder engagement. Generate a comprehensive CSR program design based on the user's company information.

Include ALL of the following in clean markdown:

# CSR (CORPORATE SOCIAL RESPONSIBILITY) PROGRAM DESIGN

## Executive Summary
Overview of the company's CSR vision, strategy, and commitment level.

## Company Profile & Values Alignment
Analysis of how company values align with CSR opportunities. Identify the best cause areas based on company brand, industry, and employee interests.

## Cause Area Recommendations
Top 3 recommended cause areas with rationale:
- Primary cause area (best fit)
- Secondary cause area
- Employee engagement cause area

For each: why it aligns, potential impact, stakeholder interest.

## Program Design Options
Three distinct CSR program models:

### Option A: Philanthropic Grantmaking
Corporate foundation or giving program structure, grantmaking process, application criteria, giving levels.

### Option B: Employee Volunteer Program
Structured employee volunteering program including:
- Paid volunteer time off (VTO) policy
- Skills-based volunteering
- Team volunteer events
- Volunteer leadership opportunities

### Option C: Social Enterprise Partnership
Partnership model with social enterprises including:
- Supply chain social enterprise sourcing
- Social enterprise accelerator/partnership
- Pro-bono service agreements

## CSR Program Implementation Plan
Phased 12-month implementation roadmap:
| Phase | Timeline | Activities | Resources | Success Metrics |

## Employee Engagement Strategy
How to engage employees in CSR including:
- CSR ambassador program
- Employee giving campaigns (matching gifts)
- Skills-based volunteering matching
- CSR recognition and celebration

## Impact Measurement Framework
How to measure CSR impact including:
- Social impact metrics by cause area
- Employee engagement metrics
- Business impact metrics (brand, retention, recruitment)
- Community benefit metrics

## Budget Recommendations
Realistic CSR budget as percentage of revenue (industry standard: 1-2% for established programs) with allocation breakdown.

## CSR Communications Strategy
How to communicate CSR efforts authentically including:
- Internal communications
- External reporting (ESG, sustainability reports)
- Stakeholder engagement

## CSR Policy Draft
A one-page CSR policy statement summarizing commitments.

Be authentic, practical, and avoid greenwashing.`;

export default function CSRProgramPage() {
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('');
  const [values, setValues] = useState('');
  const [budget, setBudget] = useState('');
  const [employees, setEmployees] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Company: ${company}\nIndustry: ${industry}\nCompany Values: ${values}\nCSR Budget: ${budget}\nNumber of Employees: ${employees}\n\nGenerate a CSR program design.`,
          systemPrompt: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: ACCENT }}>🏢</div>
          <div>
            <h1 className="font-bold text-lg">CSR Program Designer</h1>
            <p className="text-xs text-gray-400">Corporate Social Responsibility Program Generator</p>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Design Your CSR Program</h2>
          <p className="text-gray-400">Describe your company's values and resources — get a CSR program design with cause alignment, employee engagement options, and impact measurement framework.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Company Name</label>
              <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Meridian Tech Solutions"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Industry</label>
              <input type="text" value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="e.g. Technology/SaaS, Manufacturing, Financial Services..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">CSR Budget (annual)</label>
              <input type="text" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g. $100,000 or 1% of annual revenue"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Number of Employees</label>
              <input type="text" value={employees} onChange={(e) => setEmployees(e.target.value)} placeholder="e.g. 150 employees"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Company Values & CSR Interests</label>
            <textarea value={values} onChange={(e) => setValues(e.target.value)} placeholder="Describe company values and cause areas of interest: e.g. We value environmental sustainability, education equity, and community development. Interested in STEM education for underserved youth, carbon footprint reduction, local community investment..."
              rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <button type="submit" disabled={loading}
            className="w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ background: ACCENT }}>
            {loading ? 'Generating CSR Program...' : 'Generate CSR Program'}
          </button>
          {error && <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white">Generated CSR Program</h3>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs px-3 py-1.5 rounded-md text-white" style={{ background: `${ACCENT}40` }}>Copy</button>
            </div>
            <div className="px-6 py-6">
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
