import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const InfoPage = () => {
  const navigate = useNavigate();
  const { type } = useParams();

  const getContent = () => {
    switch(type) {
      case 'privacy':
        return {
          title: 'Privacy Policy',
          content: (
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>Last updated: October 26, 2024</p>
              <h3 className="font-bold text-gray-900 text-lg pt-2">1. Information We Collect</h3>
              <p>We collect information you provide directly to us, such as when you create an account, participate in events, or contact us for support.</p>
              <h3 className="font-bold text-gray-900 text-lg pt-2">2. How We Use Your Info</h3>
              <p>We use the information to provide, maintain, and improve our services, including to facilitate event organization and track community impact.</p>
              <h3 className="font-bold text-gray-900 text-lg pt-2">3. Data Security</h3>
              <p>We implement reasonable security measures to protect your personal information.</p>
            </div>
          )
        };
      case 'terms':
        return {
          title: 'Terms of Service',
          content: (
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <h3 className="font-bold text-gray-900 text-lg pt-2">1. Acceptance</h3>
              <p>By accessing Actio, you agree to be bound by these Terms of Service.</p>
              <h3 className="font-bold text-gray-900 text-lg pt-2">2. User Conduct</h3>
              <p>You agree not to misuse the services or help anyone else do so. You are responsible for your participation in real-world events.</p>
            </div>
          )
        };
      case 'about':
        return {
          title: 'About Actio',
          content: (
            <div className="space-y-6 text-gray-600 text-sm leading-relaxed text-center">
              <div className="w-24 h-24 bg-green-500 rounded-3xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-green-200">
                 <span className="text-4xl text-white">🌿</span>
              </div>
              <p className="text-lg font-medium text-gray-900">Empowering Communities.</p>
              <p>Actio was built with a simple mission: to make it easier for people to come together and clean up our planet, one piece of trash at a time.</p>
              <p>Founded in 2024, we have helped organize over 10,000 clean-up events worldwide.</p>
            </div>
          )
        };
      default:
        return { title: 'Info', content: <p>Content not found.</p> };
    }
  };

  const { title, content } = getContent();

  return (
    <div className="min-h-screen bg-white flex flex-col">
       <div className="px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 bg-white z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">{title}</h1>
       </div>
       <div className="p-6 overflow-y-auto pb-12">
          {content}
       </div>
    </div>
  );
};

export default InfoPage;