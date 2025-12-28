import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { Users, Plus, Award, ChevronRight, Mail, X, Search, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/UIComponents';

const SponsorTeam = () => {
  const navigate = useNavigate();
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showAllEmployees, setShowAllEmployees] = useState(false);

  // Initial Mock Data
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Alice Chen', hours: 42, points: 2500, avatar: 'https://picsum.photos/id/1011/100/100' },
    { id: 2, name: 'Bob Smith', hours: 38, points: 2100, avatar: 'https://picsum.photos/id/1012/100/100' },
    { id: 3, name: 'Charlie Kim', hours: 25, points: 1800, avatar: 'https://picsum.photos/id/1013/100/100' },
    { id: 4, name: 'Diana Prince', hours: 12, points: 800, avatar: 'https://picsum.photos/id/1014/100/100' },
    { id: 5, name: 'Evan Wright', hours: 10, points: 650, avatar: 'https://picsum.photos/id/1015/100/100' },
    { id: 6, name: 'Fiona Gallagher', hours: 8, points: 500, avatar: 'https://picsum.photos/id/1016/100/100' },
  ]);

  const [newEmployeeName, setNewEmployeeName] = useState('');
  const [newEmployeeEmail, setNewEmployeeEmail] = useState('');

  const handleAddEmployee = () => {
      if (!newEmployeeName || !newEmployeeEmail) return;

      const newEmp = {
          id: Date.now(),
          name: newEmployeeName,
          hours: 0,
          points: 0,
          avatar: `https://ui-avatars.com/api/?name=${newEmployeeName}&background=random`
      };

      setEmployees([newEmp, ...employees]);
      setNewEmployeeName('');
      setNewEmployeeEmail('');
      setShowInviteModal(false);
      alert('Invitation accepted! Employee account created.');
  };

  const displayedEmployees = showAllEmployees ? employees : employees.slice(0, 4);

  return (
    <Layout isSponsor>
       <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
          <div className="flex justify-between items-center mb-6">
             <h1 className="text-2xl font-bold text-gray-900">Team Impact</h1>
             <button 
                onClick={() => setShowInviteModal(true)}
                className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors"
             >
                <Plus size={24} />
             </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <div className="bg-blue-50 p-3 rounded-xl">
                <p className="text-xs text-blue-600 font-bold uppercase">Total Hours</p>
                <p className="text-2xl font-bold text-gray-900">145h</p>
             </div>
             <div className="bg-purple-50 p-3 rounded-xl">
                <p className="text-xs text-purple-600 font-bold uppercase">Participation</p>
                <p className="text-2xl font-bold text-gray-900">85%</p>
             </div>
          </div>
       </div>

       <div className="p-6 pb-24 space-y-6">
          
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 text-white shadow-lg shadow-blue-200 relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="font-bold text-lg mb-1">Add Team Members</h3>
                <p className="text-blue-100 text-sm mb-4 leading-relaxed">
                   Create accounts for your employees so they can track their volunteer impact immediately.
                </p>
                <button 
                    onClick={() => setShowInviteModal(true)}
                    className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 active:scale-95 transition-transform"
                >
                   <Plus size={16} /> Add Employee
                </button>
             </div>
             <Users className="absolute -bottom-4 -right-4 text-white opacity-20 w-32 h-32" />
          </div>

          <div>
             <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="text-yellow-500" size={20} /> Leaderboard
             </h3>
             <div className="space-y-3">
                {displayedEmployees.map((emp, i) => (
                   <div key={emp.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2">
                      <span className={`font-bold w-6 text-center ${i === 0 ? 'text-yellow-500 text-lg' : 'text-gray-400'}`}>
                         {i + 1}
                      </span>
                      <img src={emp.avatar} className="w-10 h-10 rounded-full object-cover" />
                      <div className="flex-1">
                         <h4 className="font-bold text-gray-900 text-sm">{emp.name}</h4>
                         <p className="text-xs text-gray-500">{emp.hours} hours contributed</p>
                      </div>
                      <span className="font-bold text-blue-600 text-sm">{emp.points} pts</span>
                   </div>
                ))}
             </div>
          </div>

          {!showAllEmployees && (
            <button 
                onClick={() => setShowAllEmployees(true)}
                className="w-full py-3 text-sm text-gray-500 font-medium flex items-center justify-center gap-1 hover:bg-gray-50 rounded-xl"
            >
                View All Employees <ChevronRight size={16} />
            </button>
          )}
       </div>

       {/* Add Employee Modal */}
       {showInviteModal && (
           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm">
               <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                   <div className="flex justify-between items-center mb-4">
                       <h3 className="text-lg font-bold text-gray-900">Create Employee Account</h3>
                       <button onClick={() => setShowInviteModal(false)} className="p-1 hover:bg-gray-100 rounded-full">
                           <X size={24} className="text-gray-500" />
                       </button>
                   </div>
                   
                   <p className="text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                       <span className="font-bold text-gray-700 block mb-1">Simulate Acceptance:</span>
                       Adding an employee here simulates them accepting the invite and creating their account instantly.
                   </p>

                   <div className="space-y-4">
                       <div>
                           <label className="text-sm font-bold text-gray-700 mb-1 block">Full Name</label>
                           <Input 
                                placeholder="e.g. John Doe" 
                                value={newEmployeeName}
                                onChange={(e) => setNewEmployeeName(e.target.value)}
                           />
                       </div>
                       <div>
                           <label className="text-sm font-bold text-gray-700 mb-1 block">Email Address</label>
                           <Input 
                                placeholder="e.g. john@company.com" 
                                value={newEmployeeEmail}
                                onChange={(e) => setNewEmployeeEmail(e.target.value)}
                           />
                       </div>
                       <div className="flex justify-end gap-3 pt-2">
                           <Button variant="ghost" onClick={() => setShowInviteModal(false)} className="w-auto">Cancel</Button>
                           <Button onClick={handleAddEmployee} className="w-auto px-6">Create Account</Button>
                       </div>
                   </div>
               </div>
           </div>
       )}
    </Layout>
  );
};

export default SponsorTeam;