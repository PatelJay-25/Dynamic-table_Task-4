import React, { useState } from 'react';
import { Edit2, Save, X, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ColumnEditor = ({ table, onUpdateTable }) => {
  const [editingColumn, setEditingColumn] = useState(null);
  const [showAddColumn, setShowAddColumn] = useState(false);
  const [newColumn, setNewColumn] = useState({ name: '', type: 'string', required: false });

  const columnTypes = [
    { value: 'string', label: 'Text' },
    { value: 'number', label: 'Number' },
    { value: 'boolean', label: 'True/False' },
    { value: 'date', label: 'Date' },
    { value: 'email', label: 'Email' }
  ];

  const handleAddColumn = async () => {
    if (!newColumn.name.trim()) {
      toast.error('❌ Please enter column name');
      return;
    }

    const loadingToast = toast.loading('Adding column...');
    try {
      const updatedColumns = [...table.columns, { ...newColumn, name: newColumn.name.trim() }];
      const updatedTable = { ...table, columns: updatedColumns };
      await onUpdateTable(table._id, updatedTable);
      setNewColumn({ name: '', type: 'string', required: false });
      setShowAddColumn(false);
      toast.success('✅ Column added successfully!', { id: loadingToast });
    } catch (error) {
      toast.error(`❌ Failed to add column: ${error.message}`, { id: loadingToast });
    }
  };

  const handleUpdateColumn = async (index, updatedColumn) => {
    const loadingToast = toast.loading('Updating column...');
    try {
      const updatedColumns = table.columns.map((col, i) => 
        i === index ? { ...updatedColumn, name: updatedColumn.name.trim() } : col
      );
      const updatedTable = { ...table, columns: updatedColumns };
      await onUpdateTable(table._id, updatedTable);
      setEditingColumn(null);
      toast.success('✅ Column updated successfully!', { id: loadingToast });
    } catch (error) {
      toast.error(`❌ Failed to update column: ${error.message}`, { id: loadingToast });
    }
  };

  const handleDeleteColumn = async (index) => {
    if (table.columns.length <= 1) {
      toast.error('❌ At least one column is required');
      return;
    }

    if (window.confirm('Are you sure you want to delete this column? This will also remove all data in this column.')) {
      const loadingToast = toast.loading('Deleting column...');
      try {
        const updatedColumns = table.columns.filter((_, i) => i !== index);
        const updatedData = table.data.map(row => {
          const newRow = { ...row };
          delete newRow[table.columns[index].name];
          return newRow;
        });
        const updatedTable = { ...table, columns: updatedColumns, data: updatedData };
        await onUpdateTable(table._id, updatedTable);
        toast.success('✅ Column deleted successfully!', { id: loadingToast });
      } catch (error) {
        toast.error(`❌ Failed to delete column: ${error.message}`, { id: loadingToast });
      }
    }
  };

  return (
    <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Manage Columns</h3>
        <button
          onClick={() => setShowAddColumn(!showAddColumn)}
          className="group flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold px-4 py-2 rounded-lg hover:bg-primary-50 transition-all duration-200"
        >
          <span>Add Column</span>
        </button>
      </div>

      {/* Add Column Form */}
      {showAddColumn && (
        <div className="mb-6 p-4 bg-white rounded-xl border border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <input
                type="text"
                value={newColumn.name}
                onChange={(e) => setNewColumn({ ...newColumn, name: e.target.value })}
                className="input-field"
                placeholder="Column name"
              />
            </div>
            <div className="w-40">
              <select
                value={newColumn.type}
                onChange={(e) => setNewColumn({ ...newColumn, type: e.target.value })}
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
                checked={newColumn.required}
                onChange={(e) => setNewColumn({ ...newColumn, required: e.target.checked })}
                className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label className="text-sm font-medium text-gray-700">Required</label>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleAddColumn}
                className="group p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 transform hover:scale-110"
              >
                <Save size={16} className="group-hover:scale-110 transition-transform duration-200" />
              </button>
              <button
                onClick={() => {
                  setShowAddColumn(false);
                  setNewColumn({ name: '', type: 'string', required: false });
                }}
                className="group p-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-200 transform hover:scale-110"
              >
                <X size={16} className="group-hover:rotate-90 transition-transform duration-200" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Columns List */}
      <div className="space-y-3">
        {table.columns.map((column, index) => (
          <div key={index} className="flex items-center space-x-4 p-4 bg-white rounded-xl border border-gray-200">
            {editingColumn === index ? (
              <>
                <div className="flex-1">
                  <input
                    type="text"
                    value={editingColumn.name || ''}
                    onChange={(e) => setEditingColumn({ ...editingColumn, name: e.target.value })}
                    className="input-field"
                    placeholder="Column name"
                  />
                </div>
                <div className="w-40">
                  <select
                    value={editingColumn.type || 'string'}
                    onChange={(e) => setEditingColumn({ ...editingColumn, type: e.target.value })}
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
                    checked={editingColumn.required || false}
                    onChange={(e) => setEditingColumn({ ...editingColumn, required: e.target.checked })}
                    className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label className="text-sm font-medium text-gray-700">Required</label>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleUpdateColumn(index, editingColumn)}
                    className="group p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 transform hover:scale-110"
                  >
                    <Save size={16} className="group-hover:scale-110 transition-transform duration-200" />
                  </button>
                  <button
                    onClick={() => setEditingColumn(null)}
                    className="group p-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-200 transform hover:scale-110"
                  >
                    <X size={16} className="group-hover:rotate-90 transition-transform duration-200" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-800">{column.name}</span>
                    {column.required && <span className="text-red-500 text-sm">*</span>}
                  </div>
                  <div className="text-sm text-gray-500">{column.type}</div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setEditingColumn({ ...column })}
                    className="group p-2 text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                    title="Edit column"
                  >
                    <Edit2 size={16} className="group-hover:scale-110 transition-transform duration-200" />
                  </button>
                  {table.columns.length > 1 && (
                    <button
                      onClick={() => handleDeleteColumn(index)}
                      className="group p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                      title="Delete column"
                    >
                      <Trash2 size={16} className="group-hover:scale-110 transition-transform duration-200" />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColumnEditor;
