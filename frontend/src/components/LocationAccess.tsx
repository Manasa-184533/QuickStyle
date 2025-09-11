'use client';

import { useState, useEffect } from 'react';
import { useLocation } from '../hooks/useLocation';
import LocationSearch from './LocationSearch';

interface LocationDetails {
  city: string;
  country: string;
  region: string;
}

interface LocationSuggestion {
  id: string;
  name: string;
  fullName: string;
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

export default function LocationAccess() {
  const { location, error, loading, hasPermission, requestLocation, clearLocation, getLocationDetails } = useLocation();
  const [locationDetails, setLocationDetails] = useState<LocationDetails | null>(null);
  const [showLocationCard, setShowLocationCard] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<LocationSuggestion | null>(null);
  const [searchMode, setSearchMode] = useState(false);

  useEffect(() => {
    if (location) {
      getLocationDetails(location.latitude, location.longitude)
        .then(details => {
          setLocationDetails(details);
        });
    }
  }, [location, getLocationDetails]);

  const handleLocationRequest = () => {
    setShowLocationCard(true);
    requestLocation();
  };

  const handleClose = () => {
    setShowLocationCard(false);
    clearLocation();
    setLocationDetails(null);
    setSelectedLocation(null);
    setSearchMode(false);
  };

  const handleLocationSelect = (locationSuggestion: LocationSuggestion) => {
    setSelectedLocation(locationSuggestion);
    setLocationDetails({
      city: locationSuggestion.city,
      country: locationSuggestion.country,
      region: locationSuggestion.region,
    });
    setSearchMode(false);
  };

  const handleSearchMode = () => {
    setSearchMode(true);
    clearLocation();
    setLocationDetails(null);
    setSelectedLocation(null);
  };

  if (!showLocationCard) {
    return (
      <button
        onClick={handleLocationRequest}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Location
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Location Access</h3>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {loading && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Getting your location...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            </div>
            <button
              onClick={requestLocation}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}


        {!loading && !error && !location && !selectedLocation && !searchMode && (
          <div className="text-center py-4">
            <div className="mb-4">
              <svg className="w-16 h-16 text-purple-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h4 className="text-lg font-medium text-gray-900 mb-2">Set Your Location</h4>
              <p className="text-gray-600 mb-6">
                Choose how you'd like to set your location for better shopping experience.
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={requestLocation}
                className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Use Current Location
              </button>
              
              <button
                onClick={handleSearchMode}
                className="w-full border-2 border-purple-600 text-purple-600 px-6 py-3 rounded-lg hover:bg-purple-50 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search for Location
              </button>
            </div>
          </div>
        )}

        {searchMode && (
          <div className="py-4">
            <div className="mb-4">
              <h4 className="text-lg font-medium text-gray-900 mb-2">Search for Location</h4>
              <p className="text-gray-600 mb-4">
                Type a city name to search for locations worldwide.
              </p>
            </div>
            
            <LocationSearch
              onLocationSelect={handleLocationSelect}
              placeholder="Search for a city (e.g., New York, London, Tokyo)"
              className="mb-4"
            />
            
            <button
              onClick={() => setSearchMode(false)}
              className="text-gray-600 hover:text-gray-800 text-sm"
            >
              ← Back to location options
            </button>
          </div>
        )}

        {(selectedLocation || (location && locationDetails)) && (
          <div className="text-center py-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-center mb-2">
                <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-green-800 font-medium">
                  {selectedLocation ? 'Location Selected!' : 'Location Found!'}
                </p>
              </div>
              <div className="text-gray-700 space-y-1">
                <p className="font-semibold">{locationDetails?.city}, {locationDetails?.country}</p>
                {locationDetails?.region && <p className="text-sm">{locationDetails.region}</p>}
                {selectedLocation && (
                  <p className="text-xs text-gray-500 mt-2">
                    Coordinates: {selectedLocation.latitude.toFixed(4)}, {selectedLocation.longitude.toFixed(4)}
                  </p>
                )}
                {location && (
                  <p className="text-xs text-gray-500 mt-2">
                    Coordinates: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-blue-900 mb-2">Location Benefits:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Accurate shipping estimates</li>
                <li>• Find nearby stores</li>
                <li>• Local delivery options</li>
                <li>• Regional product recommendations</li>
              </ul>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleClose}
                className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Save Location
              </button>
              <button
                onClick={() => {
                  clearLocation();
                  setSelectedLocation(null);
                  setLocationDetails(null);
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
