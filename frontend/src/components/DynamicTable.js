import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, ArrowLeft, Table, Settings } from 'lucide-react';
import { addRow, updateRow, deleteRow } from '../services/api';
import ColumnEditor from './ColumnEditor';
import toast from 'react-hot-toast';

const DynamicTable = ({ table, onUpdateTable, onDeleteTable, onBack }) => {
  const [editingRow, setEditingRow] = useState(null);
  const [editingRowIndex, setEditingRowIndex] = useState(null);
  const [newRow, setNewRow] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [showColumnEditor, setShowColumnEditor] = useState(false);

  // Debug editingRow state changes
  useEffect(() => {
    console.log('editingRow state changed:', editingRow);
  }, [editingRow]);

  // Focus first input when editing starts
  useEffect(() => {
    if (editingRow) {
      // Small delay to ensure DOM is updated
      setTimeout(() => {
        const firstInput = document.querySelector('input[type="text"], input[type="number"], input[type="email"], input[type="date"]');
        if (firstInput) {
          firstInput.focus();
          firstInput.select();
        }
      }, 100);
    }
  }, [editingRow]);

  const handleAddRow = async () => {
    const loadingToast = toast.loading('Adding row...');
    try {
      const updatedTable = await addRow(table._id, newRow);
      onUpdateTable(table._id, updatedTable);
      setNewRow({});
      setShowAddForm(false);
      toast.success('✅ Row added successfully!', { id: loadingToast });
    } catch (error) {
      toast.error(`❌ Failed to add row: ${error.message}`, { id: loadingToast });
    }
  };

  const handleUpdateRow = async (rowIndex, rowData) => {
    const loadingToast = toast.loading('Updating row...');
    try {
      const updatedTable = await updateRow(table._id, rowIndex, rowData);
      onUpdateTable(table._id, updatedTable);
      setEditingRow(null);
      setEditingRowIndex(null);
      toast.success('✅ Row updated successfully!', { id: loadingToast });
    } catch (error) {
      toast.error(`❌ Failed to update row: ${error.message}`, { id: loadingToast });
    }
  };

  const handleDeleteRow = async (rowIndex) => {
    if (window.confirm('Are you sure you want to delete this row?')) {
      const loadingToast = toast.loading('Deleting row...');
      try {
        const updatedTable = await deleteRow(table._id, rowIndex);
        onUpdateTable(table._id, updatedTable);
        toast.success('✅ Row deleted successfully!', { id: loadingToast });
      } catch (error) {
        toast.error(`❌ Failed to delete row: ${error.message}`, { id: loadingToast });
      }
    }
  };

  const handleDeleteTable = async () => {
    if (window.confirm(`Are you sure you want to delete "${table.name}"? This action cannot be undone.`)) {
      const loadingToast = toast.loading('Deleting table...');
      try {
        await onDeleteTable(table._id);
        toast.success(`✅ Table "${table.name}" deleted successfully!`, { id: loadingToast });
      } catch (error) {
        toast.error(`❌ Failed to delete table: ${error.message}`, { id: loadingToast });
      }
    }
  };

  const getInputType = (columnType) => {
    switch (columnType) {
      case 'number': return 'number';
      case 'email': return 'email';
      case 'date': return 'date';
      case 'boolean': return 'checkbox';
      default: return 'text';
    }
  };

  const formatCellValue = (value, columnType) => {
    if (value === null || value === undefined) return '';
    if (columnType === 'boolean') return value ? 'Yes' : 'No';
    if (columnType === 'date') return new Date(value).toLocaleDateString();
    return value.toString();
  };

  const renderCell = (row, column, rowIndex, isEditing = false) => {
    const value = row[column.name] || '';
    const inputType = getInputType(column.type);
    
    // Check if this specific row is being edited using index
    const isRowBeingEdited = editingRowIndex === rowIndex;
    
    console.log('renderCell called:', { 
      columnName: column.name, 
      value, 
      isRowBeingEdited, 
      editingRowIndex,
      rowIndex,
      editingRow
    });
    
    if (isRowBeingEdited) {
      if (column.type === 'boolean') {
        return (
          <input
            type="checkbox"
            checked={editingRow[column.name] || false}
            onChange={(e) => {
              const updatedRow = { ...editingRow, [column.name]: e.target.checked };
              setEditingRow(updatedRow);
            }}
            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
          />
        );
      }
      
      return (
        <input
          type={inputType}
          value={editingRow[column.name] || ''}
          onChange={(e) => {
            console.log('Input onChange triggered:', e.target.value);
            const updatedValue = column.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value;
            const updatedRow = { ...editingRow, [column.name]: updatedValue };
            setEditingRow(updatedRow);
          }}
          onFocus={(e) => {
            console.log('Input focused');
            e.target.select();
          }}
          onBlur={(e) => console.log('Input blurred')}
          autoFocus
          disabled={false}
          readOnly={false}
          maxLength={undefined}
          minLength={0}
          className="w-full min-w-[200px] px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:outline-none bg-white"
          placeholder={`Enter ${column.name}`}
          style={{ pointerEvents: 'auto', minWidth: '200px' }}
        />
      );
    }
    
    return (
      <span className="text-sm text-gray-700">
        {formatCellValue(value, column.type)}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="card shadow-strong mb-8">
        <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 border-b border-gray-200 bg-gradient-to-r from-primary-50 to-blue-50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-4 sm:space-x-6">
              <button
                onClick={onBack}
                className="group p-2 sm:p-3 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-300 transform hover:scale-105"
                title="Back to tables"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-200" />
              </button>
              <div className="min-w-0 flex-1">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gradient truncate">{table.name}</h2>
                {table.description && (
                  <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base truncate">{table.description}</p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="group btn-primary flex items-center space-x-2 shadow-glow hover:shadow-2xl"
              >
                <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                <span className="hidden sm:inline">{showAddForm ? 'Cancel' : 'Add Row'}</span>
                <span className="sm:hidden">{showAddForm ? 'Cancel' : 'Add'}</span>
              </button>
              <button
                onClick={() => setShowColumnEditor(!showColumnEditor)}
                className="group btn-secondary flex items-center space-x-2"
              >
                <Edit2 size={18} />
                <span className="hidden sm:inline">Edit</span>
              </button>
              <button
                onClick={handleDeleteTable}
                className="group btn-danger flex items-center space-x-2"
              >
                <Trash2 size={18} className="group-hover:scale-110 transition-transform duration-200" />
                <span className="hidden sm:inline">Delete Table</span>
                <span className="sm:hidden">Delete</span>
              </button>
            </div>
          </div>
        </div>

        {/* Add Row Form */}
        {showAddForm && (
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {table.columns.map((column) => (
                  <div key={column.name} className="flex-1">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {column.name}
                      {column.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {column.type === 'boolean' ? (
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={newRow[column.name] || false}
                          onChange={(e) => setNewRow({ ...newRow, [column.name]: e.target.checked })}
                          className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="text-sm text-gray-600">Yes/No</span>
                      </div>
                    ) : (
                      <input
                        type={getInputType(column.type)}
                        value={newRow[column.name] || ''}
                        onChange={(e) => {
                          const value = column.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value;
                          setNewRow({ ...newRow, [column.name]: value });
                        }}
                        className="input-field"
                        placeholder={column.name}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={handleAddRow}
                  className="group p-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 transform hover:scale-110 shadow-lg"
                >
                  <Save size={18} className="group-hover:scale-110 transition-transform duration-200" />
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setNewRow({});
                  }}
                  className="group p-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-all duration-200 transform hover:scale-110"
                >
                  <X size={18} className="group-hover:rotate-90 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Column Editor */}
        {showColumnEditor && (
          <ColumnEditor 
            table={table}
            onUpdateTable={onUpdateTable}
          />
        )}
      </div>

      {/* Table */}
      <div className="card shadow-strong overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="table-header">
              <tr>
                {table.columns.map((column) => (
                  <th
                    key={column.name}
                    className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-left min-w-[200px]"
                  >
                    <div className="flex flex-col">
                      <span className="font-bold text-sm sm:text-base">
                        {column.name}
                        {column.required && <span className="text-red-500 ml-1">*</span>}
                      </span>
                      <span className="text-xs text-gray-400 mt-1 font-normal">
                        {column.type}
                      </span>
                    </div>
                  </th>
                ))}
                <th className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-right min-w-[100px]">
                  <span className="font-bold text-sm sm:text-base">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {table.data.length === 0 ? (
                <tr>
                  <td
                    colSpan={table.columns.length + 1}
                    className="px-8 py-16 text-center"
                  >
                    <div className="flex flex-col items-center space-y-4">
                      <div className="p-4 bg-gray-100 rounded-full">
                        <Table className="text-gray-400" size={32} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">No data available</h3>
                        <p className="text-gray-500">Add some rows to get started</p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                table.data.map((row, rowIndex) => (
                  <tr key={rowIndex} className="table-row group">
                    {table.columns.map((column) => (
                      <td key={column.name} className="px-4 sm:px-6 lg:px-8 py-4 text-sm text-gray-900 min-w-[200px]">
                        {renderCell(
                          row,
                          column,
                          rowIndex,
                          editingRowIndex === rowIndex
                        )}
                      </td>
                    ))}
                    <td className="px-4 sm:px-6 lg:px-8 py-4 whitespace-nowrap text-right min-w-[100px]">
                      <div className="flex items-center justify-end space-x-2 sm:space-x-3">
                        {editingRowIndex === rowIndex ? (
                          <>
                            <button
                              onClick={() => handleUpdateRow(rowIndex, editingRow)}
                              className="group/btn p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                              title="Save changes"
                            >
                              <Save size={18} className="group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                            <button
                              onClick={() => {
                                setEditingRow(null);
                                setEditingRowIndex(null);
                              }}
                              className="group/btn p-2 text-gray-600 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                              title="Cancel editing"
                            >
                              <X size={18} className="group-hover/btn:rotate-90 transition-transform duration-200" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => {
                                console.log('Edit button clicked for row:', rowIndex);
                                console.log('Current row data:', row);
                                setEditingRow({ ...row });
                                setEditingRowIndex(rowIndex);
                                console.log('EditingRow state set to:', row);
                                console.log('EditingRowIndex set to:', rowIndex);
                              }}
                              className="group/btn p-2 text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                              title="Edit row"
                            >
                              <Edit2 size={18} className="group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                            <button
                              onClick={() => handleDeleteRow(rowIndex)}
                              className="group/btn p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                              title="Delete row"
                            >
                              <Trash2 size={18} className="group-hover/btn:scale-110 transition-transform duration-200" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DynamicTable;
