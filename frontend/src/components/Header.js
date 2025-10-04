import React from 'react';
import { Plus, ArrowLeft, Table } from 'lucide-react';

const Header = ({ onShowCreator, onBackToList, showBackButton, showCreateButton }) => {
  return (
    <header className="bg-glass backdrop-blur-md shadow-soft border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {showBackButton && (
              <button
                onClick={onBackToList}
                className="group p-3 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-300 transform hover:scale-105"
                title="Back to tables"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-200" />
              </button>
            )}
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-glow">
                <Table className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gradient">
                  Dynamic Tables
                </h1>
                <p className="text-sm text-gray-500 font-medium">
                  Create & Manage Your Data
                </p>
              </div>
            </div>
          </div>
          
          {showCreateButton && (
            <button
              onClick={onShowCreator}
              className="group btn-primary flex items-center space-x-2 shadow-glow hover:shadow-2xl"
            >
              <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
              <span className="font-semibold">Create Table</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
