import { useState, useEffect } from 'react';

// Mock data for demonstration
const mockGigs = [
  {
    gigId: '1',
    description: 'Pick up groceries from Main St. Market',
    location: 'Main St. Market, Downtown',
    posterName: 'John D.',
    payoutAmount: '15',
    status: 'available',
    createdAt: new Date(Date.now() - 1800000), // 30 minutes ago
    details: 'Need someone to pick up a few groceries: milk, bread, and bananas. Store is open until 10 PM. I\'ll venmo you for the groceries plus the gig payment.',
  },
  {
    gigId: '2',
    description: 'Walk my dog for 30 minutes',
    location: 'Riverside Park',
    posterName: 'Sarah M.',
    payoutAmount: '20',
    status: 'available',
    createdAt: new Date(Date.now() - 3600000), // 1 hour ago
    details: 'My golden retriever needs a good walk around the park. He\'s very friendly and well-trained. Leash and treats provided.',
  },
  {
    gigId: '3',
    description: 'Deliver coffee to office building',
    location: 'Tech Tower, 5th Floor',
    posterName: 'Mike R.',
    payoutAmount: '12',
    status: 'claimed',
    createdAt: new Date(Date.now() - 900000), // 15 minutes ago
    details: 'Need 4 coffees delivered from Blue Bottle Coffee to our office. Order is already placed and paid for, just need pickup and delivery.',
    workerId: 'current-user',
  },
  {
    gigId: '4',
    description: 'Return library books',
    location: 'Central Library',
    posterName: 'Emma L.',
    payoutAmount: '8',
    status: 'available',
    createdAt: new Date(Date.now() - 7200000), // 2 hours ago
    details: 'I have 3 books that need to be returned to the library. They\'re due today and I can\'t make it. Books are ready for pickup.',
  },
  {
    gigId: '5',
    description: 'Buy lunch from food truck',
    location: 'Food Truck Plaza',
    posterName: 'Alex K.',
    payoutAmount: '10',
    status: 'available',
    createdAt: new Date(Date.now() - 600000), // 10 minutes ago
    details: 'Craving the Korean BBQ truck but stuck in meetings. Need someone to grab me the bulgogi bowl with extra sauce.',
  },
];

// Helper function to calculate distance (mock implementation)
const calculateDistance = (userLat, userLng, gigLat, gigLng) => {
  // Mock distance calculation - in real app, use proper geolocation
  const baseLat = userLat || 37.7749;
  const baseLng = userLng || -122.4194;
  
  // Random distance between 0.1 and 2.5 km for demo
  return Math.random() * 2.4 + 0.1;
};

export const useGigs = (userLocation) => {
  const [gigs, setGigs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (userLocation) {
      setIsLoading(true);
      
      // Simulate API call delay
      setTimeout(() => {
        const gigsWithDistance = mockGigs.map(gig => ({
          ...gig,
          distance: calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            37.7749, // Mock gig latitude
            -122.4194 // Mock gig longitude
          ),
        }));
        
        // Sort by distance
        gigsWithDistance.sort((a, b) => a.distance - b.distance);
        
        setGigs(gigsWithDistance);
        setIsLoading(false);
      }, 1000);
    }
  }, [userLocation]);

  const acceptGig = async (gigId) => {
    setGigs(prevGigs =>
      prevGigs.map(gig =>
        gig.gigId === gigId
          ? { ...gig, status: 'claimed', workerId: 'current-user' }
          : gig
      )
    );
  };

  const completeGig = async (gigId) => {
    setGigs(prevGigs =>
      prevGigs.map(gig =>
        gig.gigId === gigId
          ? { ...gig, status: 'complete', completedAt: new Date() }
          : gig
      )
    );
  };

  const updateGigStatus = (gigId, status) => {
    setGigs(prevGigs =>
      prevGigs.map(gig =>
        gig.gigId === gigId ? { ...gig, status } : gig
      )
    );
  };

  return {
    gigs,
    isLoading,
    acceptGig,
    completeGig,
    updateGigStatus,
  };
};