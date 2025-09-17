import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import GigMap from './components/GigMap';
import GigsList from './components/GigsList';
import GigDetails from './components/GigDetails';
import ChatView from './components/ChatView';
import { useLocation } from './hooks/useLocation';
import { useGigs } from './hooks/useGigs';

function App() {
  const { isConnected } = useAccount();
  const [activeView, setActiveView] = useState('map');
  const [selectedGig, setSelectedGig] = useState(null);
  const [showChat, setShowChat] = useState(false);
  
  const { location, requestLocation, locationError } = useLocation();
  const { gigs, acceptGig, completeGig, updateGigStatus } = useGigs(location);

  useEffect(() => {
    if (isConnected && !location && !locationError) {
      requestLocation();
    }
  }, [isConnected, location, locationError, requestLocation]);

  const handleGigSelect = (gig) => {
    setSelectedGig(gig);
  };

  const handleGigAccept = async (gigId) => {
    await acceptGig(gigId);
    setShowChat(true);
  };

  const handleGigComplete = async (gigId) => {
    await completeGig(gigId);
    setSelectedGig(null);
  };

  const handleChatOpen = () => {
    setShowChat(true);
  };

  const handleChatClose = () => {
    setShowChat(false);
  };

  if (!isConnected) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-semibold mb-4">Welcome to GigDrop</h1>
            <p className="text-muted mb-6">Connect your wallet to start finding instant gigs and earning local payouts.</p>
          </div>
        </div>
      </AppShell>
    );
  }

  if (locationError) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="text-center max-w-md">
            <h2 className="text-xl font-semibold mb-4">Location Required</h2>
            <p className="text-muted mb-6">GigDrop needs your location to show nearby gigs. Please enable location access and refresh.</p>
            <button 
              onClick={requestLocation}
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium"
            >
              Enable Location
            </button>
          </div>
        </div>
      </AppShell>
    );
  }

  if (!location) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted">Getting your location...</p>
          </div>
        </div>
      </AppShell>
    );
  }

  if (showChat && selectedGig) {
    return (
      <AppShell>
        <ChatView 
          gig={selectedGig} 
          onClose={handleChatClose}
          onComplete={() => handleGigComplete(selectedGig.gigId)}
        />
      </AppShell>
    );
  }

  if (selectedGig) {
    return (
      <AppShell>
        <GigDetails 
          gig={selectedGig} 
          onBack={() => setSelectedGig(null)}
          onAccept={() => handleGigAccept(selectedGig.gigId)}
          onChat={handleChatOpen}
          onComplete={() => handleGigComplete(selectedGig.gigId)}
        />
      </AppShell>
    );
  }

  return (
    <AppShell 
      activeView={activeView} 
      onViewChange={setActiveView}
    >
      {activeView === 'map' ? (
        <GigMap 
          gigs={gigs} 
          userLocation={location}
          onGigSelect={handleGigSelect}
        />
      ) : (
        <GigsList 
          gigs={gigs} 
          onGigSelect={handleGigSelect}
        />
      )}
    </AppShell>
  );
}

export default App;