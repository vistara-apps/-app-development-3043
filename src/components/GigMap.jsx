import React, { useState } from 'react';
import { MapPin, Navigation, Zap } from 'lucide-react';

const GigMap = ({ gigs, userLocation, onGigSelect }) => {
  const [selectedGigId, setSelectedGigId] = useState(null);

  // Mock map bounds based on user location and gigs
  const mapBounds = {
    lat: userLocation.latitude,
    lng: userLocation.longitude,
    zoom: 14
  };

  const handleMarkerClick = (gig) => {
    setSelectedGigId(gig.gigId);
  };

  const handleGigCardClick = (gig) => {
    onGigSelect(gig);
  };

  return (
    <div className="h-screen pb-16 flex flex-col">
      {/* Map Area */}
      <div className="flex-1 relative bg-gray-100 overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100">
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-8 h-full">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="border border-gray-300"></div>
              ))}
            </div>
          </div>
        </div>

        {/* User Location Marker */}
        <div 
          className="absolute z-20 transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: '50%',
            top: '50%'
          }}
        >
          <div className="relative">
            <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg"></div>
            <div className="absolute inset-0 w-4 h-4 bg-primary rounded-full animate-ping opacity-20"></div>
          </div>
        </div>

        {/* Gig Markers */}
        {gigs.map((gig, index) => {
          const offsetX = (index % 3 - 1) * 100 + 50;
          const offsetY = (Math.floor(index / 3) % 3 - 1) * 80 + 50;
          
          return (
            <div
              key={gig.gigId}
              className="absolute z-10 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{
                left: `${50 + offsetX}%`,
                top: `${50 + offsetY}%`
              }}
              onClick={() => handleMarkerClick(gig)}
            >
              <div className={`relative ${selectedGigId === gig.gigId ? 'scale-125' : ''} transition-transform duration-200`}>
                <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                  gig.status === 'available' ? 'bg-accent' :
                  gig.status === 'claimed' ? 'bg-primary' :
                  'bg-muted'
                }`}>
                  <Zap className="w-3 h-3 text-white" />
                </div>
                {selectedGigId === gig.gigId && (
                  <div className="absolute inset-0 w-6 h-6 rounded-full bg-accent animate-ping opacity-30"></div>
                )}
              </div>
            </div>
          );
        })}

        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-30">
          <button className="bg-surface p-3 rounded-lg shadow-card border border-gray-200">
            <Navigation className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Location Info */}
        <div className="absolute top-4 left-4 z-30 bg-surface px-3 py-2 rounded-lg shadow-card border border-gray-200">
          <div className="flex items-center text-sm">
            <MapPin className="w-4 h-4 mr-2 text-muted" />
            <span className="text-foreground font-medium">
              {gigs.length} gigs nearby
            </span>
          </div>
        </div>
      </div>

      {/* Selected Gig Card */}
      {selectedGigId && (
        <div className="bg-surface border-t border-gray-200 p-4">
          {(() => {
            const selectedGig = gigs.find(g => g.gigId === selectedGigId);
            if (!selectedGig) return null;
            
            return (
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground mb-1">
                      {selectedGig.description}
                    </h3>
                    <div className="flex items-center text-sm text-muted">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{selectedGig.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-accent">
                      ${selectedGig.payoutAmount}
                    </div>
                    <div className="text-sm text-muted">
                      {selectedGig.distance?.toFixed(1)}km away
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleGigCardClick(selectedGig)}
                  className="w-full bg-primary text-white py-3 rounded-lg font-medium transition-colors duration-200 hover:bg-blue-600"
                >
                  View Details
                </button>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default GigMap;