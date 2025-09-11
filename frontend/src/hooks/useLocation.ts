'use client';

import { useState, useEffect } from 'react';

interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
}

interface LocationState {
  location: LocationData | null;
  error: string | null;
  loading: boolean;
  hasPermission: boolean;
}

export const useLocation = () => {
  const [state, setState] = useState<LocationState>({
    location: null,
    error: null,
    loading: false,
    hasPermission: false,
  });

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setState(prev => ({
        ...prev,
        error: 'Geolocation is not supported by this browser.',
        loading: false,
      }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          location: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          },
          error: null,
          loading: false,
          hasPermission: true,
        });
      },
      (error) => {
        let errorMessage = 'An error occurred while retrieving location.';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access was denied by the user.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.';
            break;
        }

        setState(prev => ({
          ...prev,
          error: errorMessage,
          loading: false,
          hasPermission: false,
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 600000, // 10 minutes
      }
    );
  };

  const clearLocation = () => {
    setState({
      location: null,
      error: null,
      loading: false,
      hasPermission: false,
    });
  };

  // Get city/country from coordinates using reverse geocoding
  const getLocationDetails = async (lat: number, lng: number) => {
    try {
      // Using a free geocoding service (you can replace with Google Maps API if you have a key)
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
      );
      const data = await response.json();
      return {
        city: data.city || data.locality || 'Unknown City',
        country: data.countryName || 'Unknown Country',
        region: data.principalSubdivision || '',
      };
    } catch (error) {
      console.error('Error getting location details:', error);
      return {
        city: 'Unknown City',
        country: 'Unknown Country',
        region: '',
      };
    }
  };

  return {
    ...state,
    requestLocation,
    clearLocation,
    getLocationDetails,
  };
};
