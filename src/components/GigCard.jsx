import React from 'react';
import { MapPin, Clock, DollarSign, User } from 'lucide-react';

const GigCard = ({ gig, variant = 'available', onClick }) => {
  const getStatusColor = () => {
    switch (variant) {
      case 'available': return 'border-accent bg-green-50';
      case 'claimed': return 'border-primary bg-blue-50';
      case 'complete': return 'border-muted bg-gray-50';
      default: return 'border-gray-200';
    }
  };

  const getStatusText = () => {
    switch (gig.status) {
      case 'available': return 'Available';
      case 'claimed': return 'In Progress';
      case 'complete': return 'Completed';
      default: return 'Unknown';
    }
  };

  const formatDistance = (distance) => {
    if (distance < 1) {
      return `${Math.round(distance * 1000)}m away`;
    }
    return `${distance.toFixed(1)}km away`;
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const gigTime = new Date(timestamp);
    const diffMs = now - gigTime;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 60) {
      return `${diffMins}m ago`;
    }
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) {
      return `${diffHours}h ago`;
    }
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  return (
    <div 
      className={`bg-surface rounded-lg border-2 p-4 cursor-pointer transition-all duration-200 hover:shadow-card ${getStatusColor()}`}
      onClick={() => onClick?.(gig)}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-medium text-foreground mb-1 line-clamp-2">
            {gig.description}
          </h3>
          <div className="flex items-center text-sm text-muted mb-2">
            <User className="w-4 h-4 mr-1" />
            <span>{gig.posterName}</span>
          </div>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          gig.status === 'available' ? 'bg-accent text-white' :
          gig.status === 'claimed' ? 'bg-primary text-white' :
          'bg-muted text-white'
        }`}>
          {getStatusText()}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center text-sm text-muted">
          <MapPin className="w-4 h-4 mr-2" />
          <span>{gig.location}</span>
          {gig.distance && (
            <span className="ml-auto font-medium">
              {formatDistance(gig.distance)}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-muted">
            <Clock className="w-4 h-4 mr-2" />
            <span>{formatTimeAgo(gig.createdAt)}</span>
          </div>
          
          <div className="flex items-center text-lg font-semibold text-accent">
            <DollarSign className="w-5 h-5" />
            <span>{gig.payoutAmount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GigCard;