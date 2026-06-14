import React from 'react';
import Card from '../ui/Card';
import { Shield } from 'lucide-react';

const PartnershipBadge = () => {
  const badges = [
    {
      tier: "Copper",
      color: "text-amber-700",
      bg: "bg-amber-100",
      border: "border-amber-200",
      desc: "New partner actively recruiting verified students."
    },
    {
      tier: "Silver",
      color: "text-slate-500",
      bg: "bg-slate-100",
      border: "border-slate-200",
      desc: "Consistent hiring partner with positive student feedback."
    },
    {
      tier: "Gold",
      color: "text-yellow-600",
      bg: "bg-yellow-100",
      border: "border-yellow-200",
      desc: "Top employer with high retention and performance."
    },
    {
      tier: "Platinum",
      color: "text-indigo-600",
      bg: "bg-indigo-100",
      border: "border-indigo-200",
      desc: "Premium partner demonstrating excellence in alumni hiring."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Partnership Badge System</h2>
            <p className="text-lg text-slate-600 mb-6">
              Our dynamic badge system recognizes companies based on their commitment to student success. Badges automatically upgrade based on student hiring performance and positive career outcomes.
            </p>
          </div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6 w-full">
            {badges.map((badge, idx) => (
              <Card key={idx} className={`p-6 border-2 ${badge.border} shadow-sm`}>
                <div className="flex items-center gap-4 mb-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${badge.bg}`}>
                    <Shield className={`w-6 h-6 ${badge.color}`} />
                  </div>
                  <h3 className={`text-xl font-bold ${badge.color}`}>{badge.tier} Partner</h3>
                </div>
                <p className="text-slate-600 text-sm">{badge.desc}</p>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PartnershipBadge;
