import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import GigCard from './GigCard';

const GigsList = ({ gigs, onGigSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredGigs = gigs.filter(gig => {
    const matchesSearch = gig.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         gig.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || gig.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getGigVariant = (status) => {
    switch (status) {
      case 'available': return 'available';
      case 'claimed': return 'claimed';
      case 'complete': return 'complete';
      default: return 'available';
    }
  };

  return (
    <div className="h-screen pb-16 flex flex-col">
      {/* Search and Filter Header */}
      <div className="bg-surface border-b border-gray-200 p-4 space-y-3">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
          <input
            type="text"
            placeholder="Search gigs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">
              {filteredGigs.length} gigs found
            </span>
            {statusFilter !== 'all' && (
              <span className="text-xs bg-primary text-white px-2 py-1 rounded-full">
                {statusFilter}
              </span>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 text-sm text-muted hover:text-foreground transition-colors duration-200"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
            {['all', 'available', 'claimed', 'complete'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-2 text-sm rounded-lg border transition-colors duration-200 ${
                  statusFilter === status
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface text-muted border-gray-200 hover:border-primary hover:text-primary'
                }`}
              >
                {status === 'all' ? 'All Gigs' : status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Gigs List */}
      <div className="flex-1 overflow-y-auto">
        {filteredGigs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-muted" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No gigs found</h3>
            <p className="text-muted max-w-sm">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No gigs are available in your area right now. Check back soon!'}
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {filteredGigs.map((gig) => (
              <GigCard
                key={gig.gigId}
                gig={gig}
                variant={getGigVariant(gig.status)}
                onClick={onGigSelect}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GigsList;