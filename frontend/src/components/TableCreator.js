import React, { useState } from 'react';
import { Plus, Trash2, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

const TableCreator = ({ onCreateTable, onCancel }) => {
  const [tableName, setTableName] = useState('');
  const [description, setDescription] = useState('');
  const [columns, setColumns] = useState([
    { name: '', type: 'string', required: false }
  ]);

  const columnTypes = [
    { value: 'string', label: 'Text' },
    { value: 'number', label: 'Number' },
    { value: 'boolean', label: 'True/False' },
    { value: 'date', label: 'Date' },
    { value: 'email', label: 'Email' }
  ];

  const handleAddColumn = () => {
    setColumns([...columns, { name: '', type: 'string', required: false }]);
  };

  const handleRemoveColumn = (index) => {
    if (columns.length > 1) {
      setColumns(columns.filter((_, i) => i !== index));
    } else {
      toast.error('❌ At least one column is required');
    }
  };

  const handleColumnChange = (index, field, value) => {
    const updatedColumns = columns.map((col, i) => 
      i === index ? { ...col, [field]: value } : col
    );
    setColumns(updatedColumns);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!tableName.trim()) {
      toast.error('❌ Please enter a table name');
      return;
    }

    const validColumns = columns.filter(col => col.name.trim());
    if (validColumns.length === 0) {
      toast.error('❌ Please add at least one column');
      return;
    }

    const loadingToast = toast.loading('Creating table...');
    try {
      await onCreateTable({
        name: tableName.trim(),
        description: description.trim(),
        columns: validColumns.map(col => ({
          ...col,
          name: col.name.trim()
        }))
      });
      toast.success(`✅ Table "${tableName}" created successfully!`, { id: loadingToast });
    } catch (error) {
      toast.error(`❌ Failed to create table: ${error.message}`, { id: loadingToast });
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="card shadow-strong">
        <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-primary-50 to-blue-50">
          <h2 className="text-3xl font-bold text-gradient mb-2">Create New Table</h2>
          <p className="text-gray-600 text-lg">Design your dynamic table structure with custom columns and data types</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Table Name *
              </label>
              <input
                type="text"
                value={tableName}
                onChange={(e) => setTableName(e.target.value)}
                className="input-field"
                placeholder="Enter table name"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-field"
                placeholder="Optional description"
              />
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Columns</h3>
              <button
                type="button"
                onClick={handleAddColumn}
                className="group flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold px-4 py-2 rounded-lg hover:bg-primary-50 transition-all duration-200"
              >
                <Plus size={18} className="group-hover:rotate-90 transition-transform duration-200" />
                <span>Add Column</span>
              </button>
            </div>

            <div className="space-y-4">
              {columns.map((column, index) => (
                <div key={index} className="group flex items-center space-x-4 p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200 hover:shadow-md transition-all duration-300">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={column.name}
                      onChange={(e) => handleColumnChange(index, 'name', e.target.value)}
                      className="input-field"
                      placeholder="Column name"
                    />
                  </div>
                  <div className="w-40">
                    <select
                      value={column.type}
                      onChange={(e) => handleColumnChange(index, 'type', e.target.value)}
                      className="input-field"
                    >
                      {columnTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={column.required}
                      onChange={(e) => handleColumnChange(index, 'required', e.target.checked)}
                      className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label className="text-sm font-medium text-gray-700">Required</label>
                  </div>
                  {columns.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveColumn(index)}
                      className="group/btn p-3 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200 transform hover:scale-110"
                    >
                      <Trash2 size={18} className="group-hover/btn:scale-110 transition-transform duration-200" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-6">
            <button
              type="button"
              onClick={onCancel}
              className="group btn-secondary flex items-center space-x-2"
            >
              <X size={18} className="group-hover:rotate-90 transition-transform duration-200" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              className="group btn-primary flex items-center space-x-2 shadow-glow hover:shadow-2xl"
            >
              <Save size={18} className="group-hover:scale-110 transition-transform duration-200" />
              <span>Create Table</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TableCreator;
