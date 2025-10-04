import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import TableList from './components/TableList';
import TableCreator from './components/TableCreator';
import DynamicTable from './components/DynamicTable';
import { getTables, createTable, updateTable, deleteTable } from './services/api';

function App() {
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [showCreator, setShowCreator] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      setLoading(true);
      const data = await getTables();
      setTables(data);
    } catch (error) {
      console.error('Error fetching tables:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTable = async (tableData) => {
    try {
      const newTable = await createTable(tableData);
      setTables([newTable, ...tables]);
      setShowCreator(false);
      return newTable;
    } catch (error) {
      console.error('Error creating table:', error);
      throw error;
    }
  };

  const handleUpdateTable = async (tableId, tableData) => {
    try {
      const updatedTable = await updateTable(tableId, tableData);
      setTables(tables.map(table => 
        table._id === tableId ? updatedTable : table
      ));
      if (selectedTable && selectedTable._id === tableId) {
        setSelectedTable(updatedTable);
      }
      return updatedTable;
    } catch (error) {
      console.error('Error updating table:', error);
      throw error;
    }
  };

  const handleDeleteTable = async (tableId) => {
    try {
      await deleteTable(tableId);
      setTables(tables.filter(table => table._id !== tableId));
      if (selectedTable && selectedTable._id === tableId) {
        setSelectedTable(null);
      }
    } catch (error) {
      console.error('Error deleting table:', error);
      throw error;
    }
  };

  const handleSelectTable = (table) => {
    setSelectedTable(table);
    setShowCreator(false);
  };

  const handleBackToList = () => {
    setSelectedTable(null);
    setShowCreator(false);
  };

  const handleShowCreator = () => {
    setShowCreator(true);
    setSelectedTable(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#fff',
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            fontSize: '14px',
            fontWeight: '500',
            padding: '16px 20px',
          },
          success: {
            style: {
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#10b981',
            },
          },
          error: {
            style: {
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#ef4444',
            },
          },
          loading: {
            style: {
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            },
          },
        }}
      />
      
      <Header 
        onShowCreator={handleShowCreator}
        onBackToList={handleBackToList}
        showBackButton={selectedTable || showCreator}
        showCreateButton={!showCreator}
      />

      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center min-h-96">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 bg-primary-600 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        ) : showCreator ? (
          <TableCreator 
            onCreateTable={handleCreateTable}
            onCancel={() => setShowCreator(false)}
          />
        ) : selectedTable ? (
          <DynamicTable 
            table={selectedTable}
            onUpdateTable={handleUpdateTable}
            onDeleteTable={handleDeleteTable}
            onBack={handleBackToList}
          />
        ) : (
          <TableList 
            tables={tables}
            onSelectTable={handleSelectTable}
            onDeleteTable={handleDeleteTable}
            onCreateTable={handleShowCreator}
          />
        )}
      </main>
    </div>
  );
}

export default App;
