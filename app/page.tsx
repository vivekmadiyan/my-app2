"use client";

import React, { useState, useMemo } from "react";
import { 
  FiEdit, FiTrash, FiPlus, FiX, FiUser,
  FiChevronLeft, FiChevronRight, FiSearch, FiArrowUp, FiArrowDown 
} from "react-icons/fi";
import { useData } from "./context/DataContext";
import MyForm from "./components/MyForm";
import toast from "react-hot-toast"; 
import Link from "next/link";
const ROWS_PER_PAGE = 5;

const DataTable = () => {
  const { submissions, deleteSubmission } = useData();
  
  // States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEditIndex, setSelectedEditIndex] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' | null }>({
    key: 'username',
    direction: 'asc'
  });

  // 2. Added Delete Handler with Toast
  const handleDelete = (index: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteSubmission(index);
      toast.success("User deleted successfully!");
    }
  };

  // 1. Filter, Sort, and Paginate Logic
  const processedData = useMemo(() => {
    // A. Filter
    let filtered = submissions.map((item, index) => ({ ...item, originalIndex: index }))
      .filter(user => 
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );

    // B. Sort
    if (sortConfig.direction) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key as keyof typeof a];
        const bValue = b[sortConfig.key as keyof typeof b];
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [submissions, searchTerm, sortConfig]);

  // C. Paginate the processed data
  const totalPages = Math.ceil(processedData.length / ROWS_PER_PAGE);
  const paginatedData = processedData.slice(
    (currentPage - 1) * ROWS_PER_PAGE,
    (currentPage - 1) * ROWS_PER_PAGE + ROWS_PER_PAGE
  );

  // Handlers
  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const openEditModal = (index: number) => {
    setSelectedEditIndex(index);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg border border-gray-100">
      
      {/* Header & Search */}
      <Link 
  href="/profile"
  className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 px-4 py-2 rounded-lg border border-gray-200 hover:bg-indigo-50 transition-all font-medium text-sm"
>
  <FiUser /> My Profile
</Link>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">User Management</h2>
          <p className="text-gray-500 text-sm">Search, sort, and manage your data entries.</p>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <button 
            onClick={() => { setSelectedEditIndex(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white py-2 px-5 rounded-lg hover:bg-indigo-700 shadow-md whitespace-nowrap"
          >
            <FiPlus /> Add User
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['username', 'email', 'age'].map((key) => (
                <th 
                  key={key}
                  onClick={() => handleSort(key)}
                  className="py-4 px-4 font-semibold text-gray-600 text-xs uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    {key}
                    {sortConfig.key === key && (
                      sortConfig.direction === 'asc' ? <FiArrowUp /> : <FiArrowDown />
                    )}
                  </div>
                </th>
              ))}
              <th className="py-4 px-4 text-right font-semibold text-gray-600 text-xs uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedData.map((user) => (
              <tr key={user.originalIndex} className="hover:bg-gray-50/50 group transition-colors">
                <td className="py-4 px-4 font-medium text-gray-800">{user.username}</td>
                <td className="py-4 px-4 text-gray-600">{user.email}</td>
                <td className="py-4 px-4 text-gray-600">{user.age}</td>
                <td className="py-4 px-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => openEditModal(user.originalIndex)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                      <FiEdit size={16} />
                    </button>
                    {/* 3. Swapped deleteSubmission for handleDelete */}
                    <button onClick={() => handleDelete(user.originalIndex)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <FiTrash size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {processedData.length === 0 && (
          <div className="py-12 text-center text-gray-400">No matching results found.</div>
        )}
      </div>

      {/* Pagination */}
      {processedData.length > 0 && (
        <div className="mt-6 flex items-center justify-between border-t pt-6">
          <p className="text-sm text-gray-500 italic">
            Showing {Math.min(processedData.length, ROWS_PER_PAGE)} of {processedData.length} entries
          </p>
          <div className="flex gap-1">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-30 transition-all"
            >
              <FiChevronLeft size={18} />
            </button>
            <span className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg border border-indigo-100">
              Page {currentPage} of {totalPages}
            </span>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-30 transition-all"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Modal Container */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-150">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"><FiX size={24} /></button>
            <MyForm editIndex={selectedEditIndex} onClose={() => setIsModalOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;