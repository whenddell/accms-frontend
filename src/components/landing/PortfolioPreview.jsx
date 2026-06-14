import React from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { Award, Download, Share2, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';

const PortfolioPreview = () => {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Preview */}
          <div className="relative">
            <div className="absolute inset-0 bg-brand-200 blur-[80px] opacity-40 rounded-full"></div>
            <Card className="relative p-6 border-slate-200 shadow-2xl bg-white">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl">
                    JS
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900">Juan Dela Cruz</h3>
                    <p className="text-slate-500">BS Information Technology</p>
                  </div>
                </div>
                <Badge variant="success" className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Verified Student
                </Badge>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Verified Credentials</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <Award className="text-amber-500 w-5 h-5" />
                      <div>
                        <p className="text-sm font-semibold">Dean's Lister - 1st Semester</p>
                        <p className="text-xs text-slate-500">A.Y. 2023-2024</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <Award className="text-blue-500 w-5 h-5" />
                      <div>
                        <p className="text-sm font-semibold">Cisco CCNA Certification</p>
                        <p className="text-xs text-slate-500">Issued by Cisco Systems</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Skills Summary</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">React.js</Badge>
                    <Badge variant="outline">Node.js</Badge>
                    <Badge variant="outline">UI/UX Design</Badge>
                    <Badge variant="outline">Network Admin</Badge>
                    <Badge variant="outline">Python</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Your Professional <span className="text-gradient">Digital Portfolio</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Consolidate your academic achievements, certifications, and skills into a single, beautifully designed digital portfolio. Every credential is automatically verified against university records, providing instant trust for employers.
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-brand-500 flex-shrink-0" />
                <span className="text-slate-700">Display verified university credentials seamlessly.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-brand-500 flex-shrink-0" />
                <span className="text-slate-700">Highlight technical and soft skills dynamically.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-brand-500 flex-shrink-0" />
                <span className="text-slate-700">Share your profile with a secure public link.</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-4">
              <Button variant="primary" icon={<Download className="w-4 h-4" />}>
                Resume Generation
              </Button>
              <Button variant="secondary" icon={<Share2 className="w-4 h-4" />}>
                Portfolio Sharing
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PortfolioPreview;
