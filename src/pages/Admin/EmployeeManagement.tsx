import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/UI/InteractiveWidgets';
import type { Employee } from '../../data/mockData';

const inputClass = "w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-all";
const labelClass = "block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5";

const DEPT_COLORS: Record<string, string> = {
  Engineering: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  'Product & Design': 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300',
  Sales: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
  'Human Resources': 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300',
  'Growth & Marketing': 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
  'Executive Office': 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
};

const EmployeeManagement: React.FC = () => {
  const { employees, addEmployee, editEmployee, deleteEmployee } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [bio, setBio] = useState('');
  const [funFact, setFunFact] = useState('');
  const [skillsStr, setSkillsStr] = useState('');
  const [avatar, setAvatar] = useState('');
  const [phone, setPhone] = useState('');

  const filtered = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch && (deptFilter ? emp.department === deptFilter : true);
  });

  const uniqueDepartments = Array.from(new Set(employees.map((emp) => emp.department)));

  const resetForm = () => {
    setName(''); setEmail(''); setDepartment('Engineering'); setRole('');
    setLocation('San Francisco, CA'); setBio(''); setFunFact('');
    setSkillsStr(''); setAvatar(''); setPhone('+1 (555) 000-0000');
  };

  const handleOpenAdd = () => { resetForm(); setIsAddOpen(true); };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !role || !department) return;
    addEmployee({ name, email, department, role, location, bio, funFact, skills: skillsStr.split(',').map(s => s.trim()).filter(Boolean), avatar, phone });
    setIsAddOpen(false);
  };

  const handleOpenEdit = (emp: Employee) => {
    setSelectedEmp(emp);
    setName(emp.name); setEmail(emp.email); setDepartment(emp.department);
    setRole(emp.role); setLocation(emp.location); setBio(emp.bio || '');
    setFunFact(emp.funFact || ''); setSkillsStr(emp.skills.join(', '));
    setAvatar(emp.avatar || ''); setPhone(emp.phone || '');
    setIsEditOpen(true);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmp || !name || !email || !role || !department) return;
    editEmployee(selectedEmp.id, { name, email, department, role, location, bio, funFact, skills: skillsStr.split(',').map(s => s.trim()).filter(Boolean), avatar, phone });
    setIsEditOpen(false);
  };

  const handleDelete = (id: string, empName: string) => {
    if (window.confirm(`Remove ${empName} from the directory?`)) deleteEmployee(id);
  };

  const renderFormFields = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div><label className={labelClass}>Full Name *</label><input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Jane Cooper" className={inputClass} /></div>
        <div><label className={labelClass}>Corporate Email *</label><input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="jane@pulse.com" className={inputClass} /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className={labelClass}>Department *</label><input type="text" required value={department} onChange={e => setDepartment(e.target.value)} placeholder="Engineering" className={inputClass} /></div>
        <div><label className={labelClass}>Role Title *</label><input type="text" required value={role} onChange={e => setRole(e.target.value)} placeholder="Systems Engineer" className={inputClass} /></div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div><label className={labelClass}>Location</label><input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="Boston, MA" className={inputClass} /></div>
        <div><label className={labelClass}>Phone</label><input type="text" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000" className={inputClass} /></div>
        <div><label className={labelClass}>Avatar URL</label><input type="url" value={avatar} onChange={e => setAvatar(e.target.value)} placeholder="https://…" className={inputClass} /></div>
      </div>
      <div><label className={labelClass}>Skills (comma separated)</label><input type="text" value={skillsStr} onChange={e => setSkillsStr(e.target.value)} placeholder="Python, Kubernetes, AWS" className={inputClass} /></div>
      <div><label className={labelClass}>Bio</label><textarea value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell us about the teammate…" className={`${inputClass} h-24 resize-none`} /></div>
      <div><label className={labelClass}>Fun Fact</label><input type="text" value={funFact} onChange={e => setFunFact(e.target.value)} placeholder="I play underwater rugby…" className={inputClass} /></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-xl">manage_accounts</span>
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Employee Directory</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Review profiles, edit credentials, or register new hires.</p>
          </div>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-blue-500/25 cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">person_add</span>
          Add Employee
        </button>
      </div>

      {/* Search & Filters */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 shadow-sm">
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-base">search</span>
          <input
            type="text" value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, role, or email…"
            className={`${inputClass} pl-10`}
          />
        </div>
        <div className="w-full md:w-60">
          <select
            value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}
            className={inputClass}
          >
            <option value="">All Departments</option>
            {uniqueDepartments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 font-medium pl-2">
          <span className="font-bold text-gray-700 dark:text-gray-300">{filtered.length}</span> of {employees.length} employees
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Department & Role</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Location</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Score</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-16 text-gray-400 dark:text-gray-600">
                    <span className="material-symbols-outlined text-5xl block mb-2">person_off</span>
                    No employees match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {emp.avatar ? (
                          <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-full object-cover border-2 border-gray-100 dark:border-gray-700 flex-shrink-0" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center font-bold text-white text-sm flex-shrink-0">
                            {emp.initials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-gray-900 dark:text-white truncate">{emp.name}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{emp.role}</p>
                      <span className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${DEPT_COLORS[emp.department] || 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                        {emp.department}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 hidden md:table-cell">{emp.location}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-3 py-1 rounded-full">
                        {emp.participationScore} pts
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleOpenEdit(emp)}
                          className="w-8 h-8 flex items-center justify-center rounded-xl text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all cursor-pointer"
                          title="Edit employee"
                        >
                          <span className="material-symbols-outlined text-base">edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(emp.id, emp.name)}
                          className="w-8 h-8 flex items-center justify-center rounded-xl text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
                          title="Remove employee"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Register New Employee" size="lg">
        <form onSubmit={handleAddSubmit} className="space-y-4">
          {renderFormFields()}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
            <button type="button" onClick={() => setIsAddOpen(false)} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-bold text-sm cursor-pointer transition-colors">Cancel</button>
            <button type="submit" className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold text-sm cursor-pointer hover:from-blue-400 hover:to-cyan-400 shadow-md transition-all active:scale-95">Register Employee</button>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title={`Edit: ${selectedEmp?.name}`} size="lg">
        {selectedEmp && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            {renderFormFields()}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <button type="button" onClick={() => setIsEditOpen(false)} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-bold text-sm cursor-pointer transition-colors">Cancel</button>
              <button type="submit" className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold text-sm cursor-pointer hover:from-blue-400 hover:to-cyan-400 shadow-md transition-all active:scale-95">Save Updates</button>
            </div>
          </form>
        )}
      </Modal>

    </div>
  );
};

export default EmployeeManagement;
