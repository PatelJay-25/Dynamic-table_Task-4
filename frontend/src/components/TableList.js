import React from 'react';
import { Table, Trash2, Eye, Calendar, Database } from 'lucide-react';
import toast from 'react-hot-toast';

const TableList = ({ tables, onSelectTable, onDeleteTable, onCreateTable }) => {
  const handleDelete = async (tableId, tableName) => {
    if (window.confirm(`Are you sure you want to delete "${tableName}"? This action cannot be undone.`)) {
      const loadingToast = toast.loading('Deleting table...');
      try {
        await onDeleteTable(tableId);
        toast.success(`✅ Table "${tableName}" deleted successfully!`, { id: loadingToast });
      } catch (error) {
        toast.error(`❌ Failed to delete table: ${error.message}`, { id: loadingToast });
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (tables.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <Database className="relative mx-auto text-primary-500 mb-4 animate-bounce-gentle" size={80} />
        </div>
        <h3 className="text-3xl font-bold text-gray-700 mb-3">No tables found</h3>
        <p className="text-gray-500 mb-8 text-lg max-w-md mx-auto">Create your first dynamic table to get started with managing your data</p>
        <button
          onClick={onCreateTable}
          className="btn-primary text-lg px-8 py-4 shadow-glow hover:shadow-2xl transform hover:scale-105"
        >
          Create Your First Table
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gradient mb-4">Your Tables</h2>
        <p className="text-gray-600 text-lg">Manage and view your dynamic tables</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tables.map((table, index) => (
          <div
            key={table._id}
            className="group card-hover animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl group-hover:from-primary-200 group-hover:to-primary-300 transition-all duration-300">
                    <Table className="text-primary-600 group-hover:scale-110 transition-transform duration-300" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 truncate group-hover:text-primary-600 transition-colors duration-300">
                      {table.name}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium">
                      {table.columns.length} columns
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => onSelectTable(table)}
                    className="group/btn p-3 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                    title="View table"
                  >
                    <Eye size={18} className="group-hover/btn:scale-110 transition-transform duration-200" />
                  </button>
                  <button
                    onClick={() => handleDelete(table._id, table.name)}
                    className="group/btn p-3 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                    title="Delete table"
                  >
                    <Trash2 size={18} className="group-hover/btn:scale-110 transition-transform duration-200" />
                  </button>
                </div>
              </div>

              {table.description && (
                <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {table.description}
                </p>
              )}

              <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                  <Database size={16} className="text-primary-500" />
                  <span className="font-medium">{table.data.length} rows</span>
                </div>
                <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                  <Calendar size={16} className="text-primary-500" />
                  <span className="font-medium">{formatDate(table.updatedAt)}</span>
                </div>
              </div>
            </div>

            <div className="px-8 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
              <button
                onClick={() => onSelectTable(table)}
                className="group/btn w-full text-primary-600 hover:text-primary-700 font-semibold text-sm transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Open Table</span>
                <span className="group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableList;
