import React from 'react';
import Layout from '../../components/Layout';
import { ArrowLeft, Download, Share2, Award, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SponsorCertificates = () => {
  const navigate = useNavigate();

  const certificates = [
    {
      id: 1,
      title: 'Gold Tier Partner 2024',
      issuer: 'Green Warriors Org',
      date: 'Oct 01, 2024',
      type: 'Organization'
    },
    {
      id: 2,
      title: 'Event Champion: Coastal Cleanup',
      issuer: 'Actio',
      date: 'Sep 15, 2024',
      type: 'Event'
    },
    {
      id: 3,
      title: 'Community Sustainer',
      issuer: 'City Park Dept',
      date: 'Aug 20, 2024',
      type: 'Supplies'
    }
  ];

  return (
    <Layout isSponsor>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Impact Certificates</h1>
       </div>

       <div className="p-6 space-y-6 pb-24">
          <p className="text-gray-500 text-sm">
             Official recognition of your contributions to the community.
          </p>

          {certificates.map((cert) => (
             <div key={cert.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden relative group">
                <div className="h-2 bg-gradient-to-r from-yellow-400 to-yellow-600"></div>
                <div className="p-5">
                   <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600 border border-yellow-100">
                         <Award size={24} />
                      </div>
                      <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                         {cert.type}
                      </span>
                   </div>
                   
                   <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{cert.title}</h3>
                   <p className="text-sm text-gray-500 mb-4">Issued by <span className="font-semibold text-gray-700">{cert.issuer}</span></p>

                   <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
                      <Calendar size={12} />
                      <span>Issued on {cert.date}</span>
                   </div>

                   <div className="flex gap-3 border-t border-gray-50 pt-4">
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-gray-50 text-gray-700 font-bold text-xs hover:bg-gray-100 transition-colors">
                         <Download size={14} /> Download PDF
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-blue-50 text-blue-600 font-bold text-xs hover:bg-blue-100 transition-colors">
                         <Share2 size={14} /> Share
                      </button>
                   </div>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-24 h-24 bg-yellow-50 rounded-full opacity-50 pointer-events-none"></div>
             </div>
          ))}
       </div>
    </Layout>
  );
};

export default SponsorCertificates;