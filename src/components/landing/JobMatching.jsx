import React from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Bookmark, Building2, MapPin, Briefcase } from 'lucide-react';

const JobMatching = () => {
  return (
    <section id="jobs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Smart Job Matching</h2>
          <p className="text-lg text-slate-600 mb-4">
            Discover career opportunities perfectly tailored to your verified credentials and skills. Our algorithm ensures you see the most relevant roles first.
          </p>
          <p className="text-xs text-amber-600 font-medium bg-amber-50 inline-block px-3 py-1 rounded-full">
            * Note: Available according to student eligibility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Job Card 1 */}
          <Card hover className="p-6 border-slate-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">
                T
              </div>
              <Badge variant="success" className="font-bold border border-green-200">
                98% Match
              </Badge>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Frontend Developer</h3>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Building2 className="w-4 h-4" /> TechCorp Solutions
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <MapPin className="w-4 h-4" /> Makati City (Hybrid)
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Briefcase className="w-4 h-4" /> Full-time
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">Apply Now</Button>
              <Button variant="secondary" className="px-3" aria-label="Save Job">
                <Bookmark className="w-5 h-5" />
              </Button>
            </div>
          </Card>

          {/* Job Card 2 */}
          <Card hover className="p-6 border-slate-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-bold">
                N
              </div>
              <Badge variant="success" className="font-bold border border-green-200">
                92% Match
              </Badge>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Network Engineer</h3>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Building2 className="w-4 h-4" /> NetSys Philippines
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <MapPin className="w-4 h-4" /> BGC, Taguig
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Briefcase className="w-4 h-4" /> Entry Level
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">Apply Now</Button>
              <Button variant="secondary" className="px-3" aria-label="Save Job">
                <Bookmark className="w-5 h-5" />
              </Button>
            </div>
          </Card>

          {/* Job Card 3 */}
          <Card hover className="p-6 border-slate-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 font-bold">
                C
              </div>
              <Badge variant="warning" className="font-bold border border-amber-200 text-amber-700">
                85% Match
              </Badge>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">UI/UX Designer</h3>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Building2 className="w-4 h-4" /> Creative Studios
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <MapPin className="w-4 h-4" /> Remote
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Briefcase className="w-4 h-4" /> Internship
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">Apply Now</Button>
              <Button variant="secondary" className="px-3" aria-label="Save Job">
                <Bookmark className="w-5 h-5" />
              </Button>
            </div>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default JobMatching;
