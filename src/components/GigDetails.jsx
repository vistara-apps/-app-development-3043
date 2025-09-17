import React from 'react';
import { ArrowLeft, MapPin, Clock, DollarSign, User, MessageCircle, CheckCircle } from 'lucide-react';

const GigDetails = ({ gig, onBack, onAccept, onChat, onComplete }) => {
  const canAccept = gig.status === 'available';
  const canChat = gig.status === 'claimed';
  const canComplete = gig.status === 'claimed';

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const gigTime = new Date(timestamp);
    const diffMs = now - gigTime;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 60) {
      return `${diffMins} minutes ago`;
    }
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) {
      return `${diffHours} hours ago`;
    }
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} days ago`;
  };

  const getStatusDisplay = () => {
    switch (gig.status) {
      case 'available':
        return { color: 'text-accent', bg: 'bg-green-50', text: 'Available' };
      case 'claimed':
        return { color: 'text-primary', bg: 'bg-blue-50', text: 'In Progress' };
      case 'complete':
        return { color: 'text-muted', bg: 'bg-gray-50', text: 'Completed' };
      default:
        return { color: 'text-muted', bg: 'bg-gray-50', text: 'Unknown' };
    }
  };

  const status = getStatusDisplay();

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-surface border-b border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-foreground">Gig Details</h1>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${status.bg} ${status.color}`}>
            {status.text}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Gig Info */}
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            {gig.description}
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <User className="w-5 h-5 text-muted mr-3" />
              <div>
                <div className="font-medium text-foreground">{gig.posterName}</div>
                <div className="text-sm text-muted">Posted by</div>
              </div>
            </div>

            <div className="flex items-center">
              <MapPin className="w-5 h-5 text-muted mr-3" />
              <div>
                <div className="font-medium text-foreground">{gig.location}</div>
                <div className="text-sm text-muted">
                  {gig.distance ? `${gig.distance.toFixed(1)}km away` : 'Location'}
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <Clock className="w-5 h-5 text-muted mr-3" />
              <div>
                <div className="font-medium text-foreground">{formatTimeAgo(gig.createdAt)}</div>
                <div className="text-sm text-muted">Posted</div>
              </div>
            </div>

            <div className="flex items-center">
              <DollarSign className="w-5 h-5 text-muted mr-3" />
              <div>
                <div className="font-medium text-foreground text-xl">${gig.payoutAmount}</div>
                <div className="text-sm text-muted">Payout amount</div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Details */}
        {gig.details && (
          <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
            <h3 className="font-semibold text-foreground mb-3">Additional Details</h3>
            <p className="text-muted leading-relaxed">{gig.details}</p>
          </div>
        )}

        {/* Requirements */}
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <h3 className="font-semibold text-foreground mb-3">What's needed</h3>
          <ul className="space-y-2 text-muted">
            <li className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span>Complete the task as described</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span>Communicate with the poster if you have questions</span>
            </li>
            <li className="flex items-start">
              <span className="text-accent mr-2">•</span>
              <span>Mark as complete when finished</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-surface border-t border-gray-200 p-4 space-y-3">
        {canAccept && (
          <button
            onClick={onAccept}
            className="w-full bg-accent text-white py-4 rounded-lg font-semibold text-lg transition-colors duration-200 hover:bg-green-600"
          >
            Accept Gig
          </button>
        )}

        {canChat && (
          <div className="flex space-x-3">
            <button
              onClick={onChat}
              className="flex-1 bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors duration-200 hover:bg-blue-600"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat</span>
            </button>
            
            {canComplete && (
              <button
                onClick={onComplete}
                className="flex-1 bg-accent text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors duration-200 hover:bg-green-600"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Complete</span>
              </button>
            )}
          </div>
        )}

        {gig.status === 'complete' && (
          <div className="text-center py-4">
            <div className="flex items-center justify-center space-x-2 text-accent">
              <CheckCircle className="w-6 h-6" />
              <span className="font-medium text-lg">Gig Completed</span>
            </div>
            <p className="text-muted mt-2">Payment has been processed to your wallet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GigDetails;