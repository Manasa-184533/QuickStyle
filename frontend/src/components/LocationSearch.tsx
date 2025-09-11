'use client';

import { useState, useEffect, useRef } from 'react';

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

interface LocationSearchProps {
  onLocationSelect: (location: LocationSuggestion) => void;
  placeholder?: string;
  className?: string;
}

export default function LocationSearch({ 
  onLocationSelect, 
  placeholder = "Search for a city or location...",
  className = "" 
}: LocationSearchProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Debounce search to avoid too many API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length >= 2) {
        searchLocations(query);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const searchLocations = async (searchQuery: string) => {
    setLoading(true);
    try {
      // Using Nominatim (OpenStreetMap) - completely free geocoding API
      // This gives access to every location worldwide including all Indian cities/towns/villages
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=8&addressdetails=1&extratags=1`,
        {
          headers: {
            'User-Agent': 'QuickStyle-Ecommerce-App/1.0'
          }
        }
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch locations');
      }

      const data = await response.json();
      
      const locations: LocationSuggestion[] = data.map((item: any, index: number) => {
        // Extract city, region, country from the address
        const address = item.address || {};
        const city = address.city || address.town || address.village || address.hamlet || address.suburb || item.display_name.split(',')[0];
        const region = address.state || address.province || address.region || '';
        const country = address.country || '';
        
        // Create a clean display name
        const displayParts = [city];
        if (region && region !== city) displayParts.push(region);
        if (country && country !== region) displayParts.push(country);
        
        return {
          id: `${item.place_id}-${index}`,
          name: city,
          fullName: displayParts.join(', '),
          city: city,
          region: region,
          country: country,
          latitude: parseFloat(item.lat),
          longitude: parseFloat(item.lon),
        };
      });

      setSuggestions(locations);
      setShowSuggestions(true);
      setSelectedIndex(-1);
    } catch (error) {
      console.error('Error searching locations:', error);
      // Fallback to mock data if API fails
      const mockLocations = generateMockSuggestions(searchQuery);
      setSuggestions(mockLocations);
      setShowSuggestions(true);
      setSelectedIndex(-1);
    } finally {
      setLoading(false);
    }
  };

  // Mock function to generate location suggestions
  // Replace this with actual API calls in production
  const generateMockSuggestions = (searchQuery: string): LocationSuggestion[] => {
    const mockData = [
      // Major US Cities
      { name: 'New York', region: 'New York', country: 'United States', lat: 40.7128, lng: -74.0060 },
      { name: 'Los Angeles', region: 'California', country: 'United States', lat: 34.0522, lng: -118.2437 },
      { name: 'Chicago', region: 'Illinois', country: 'United States', lat: 41.8781, lng: -87.6298 },
      { name: 'Houston', region: 'Texas', country: 'United States', lat: 29.7604, lng: -95.3698 },
      { name: 'Miami', region: 'Florida', country: 'United States', lat: 25.7617, lng: -80.1918 },
      { name: 'San Francisco', region: 'California', country: 'United States', lat: 37.7749, lng: -122.4194 },
      { name: 'Boston', region: 'Massachusetts', country: 'United States', lat: 42.3601, lng: -71.0589 },
      { name: 'Seattle', region: 'Washington', country: 'United States', lat: 47.6062, lng: -122.3321 },
      
      // European Cities
      { name: 'London', region: 'England', country: 'United Kingdom', lat: 51.5074, lng: -0.1278 },
      { name: 'Paris', region: 'Île-de-France', country: 'France', lat: 48.8566, lng: 2.3522 },
      { name: 'Berlin', region: 'Berlin', country: 'Germany', lat: 52.5200, lng: 13.4050 },
      { name: 'Madrid', region: 'Madrid', country: 'Spain', lat: 40.4168, lng: -3.7038 },
      { name: 'Rome', region: 'Lazio', country: 'Italy', lat: 41.9028, lng: 12.4964 },
      { name: 'Amsterdam', region: 'North Holland', country: 'Netherlands', lat: 52.3676, lng: 4.9041 },
      { name: 'Barcelona', region: 'Catalonia', country: 'Spain', lat: 41.3851, lng: 2.1734 },
      { name: 'Vienna', region: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738 },
      
      // Asian Cities
      { name: 'Tokyo', region: 'Tokyo', country: 'Japan', lat: 35.6762, lng: 139.6503 },
      { name: 'Mumbai', region: 'Maharashtra', country: 'India', lat: 19.0760, lng: 72.8777 },
      { name: 'New Delhi', region: 'Delhi', country: 'India', lat: 28.6139, lng: 77.2090 },
      { name: 'Singapore', region: 'Singapore', country: 'Singapore', lat: 1.3521, lng: 103.8198 },
      { name: 'Bangkok', region: 'Bangkok', country: 'Thailand', lat: 13.7563, lng: 100.5018 },
      { name: 'Seoul', region: 'Seoul', country: 'South Korea', lat: 37.5665, lng: 126.9780 },
      { name: 'Hong Kong', region: 'Hong Kong', country: 'Hong Kong', lat: 22.3193, lng: 114.1694 },
      { name: 'Shanghai', region: 'Shanghai', country: 'China', lat: 31.2304, lng: 121.4737 },
      { name: 'Beijing', region: 'Beijing', country: 'China', lat: 39.9042, lng: 116.4074 },
      { name: 'Bangalore', region: 'Karnataka', country: 'India', lat: 12.9716, lng: 77.5946 },
      { name: 'Chennai', region: 'Tamil Nadu', country: 'India', lat: 13.0827, lng: 80.2707 },
      { name: 'Hyderabad', region: 'Telangana', country: 'India', lat: 17.3850, lng: 78.4867 },
      
      // Other Major Cities
      { name: 'Sydney', region: 'New South Wales', country: 'Australia', lat: -33.8688, lng: 151.2093 },
      { name: 'Melbourne', region: 'Victoria', country: 'Australia', lat: -37.8136, lng: 144.9631 },
      { name: 'Toronto', region: 'Ontario', country: 'Canada', lat: 43.6532, lng: -79.3832 },
      { name: 'Vancouver', region: 'British Columbia', country: 'Canada', lat: 49.2827, lng: -123.1207 },
      { name: 'Dubai', region: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lng: 55.2708 },
      { name: 'São Paulo', region: 'São Paulo', country: 'Brazil', lat: -23.5505, lng: -46.6333 },
      { name: 'Mexico City', region: 'Mexico City', country: 'Mexico', lat: 19.4326, lng: -99.1332 },
      { name: 'Buenos Aires', region: 'Buenos Aires', country: 'Argentina', lat: -34.6118, lng: -58.3960 },
      { name: 'Cairo', region: 'Cairo', country: 'Egypt', lat: 30.0444, lng: 31.2357 },
      { name: 'Lagos', region: 'Lagos', country: 'Nigeria', lat: 6.5244, lng: 3.3792 },
      { name: 'Cape Town', region: 'Western Cape', country: 'South Africa', lat: -33.9249, lng: 18.4241 },
      { name: 'Johannesburg', region: 'Gauteng', country: 'South Africa', lat: -26.2041, lng: 28.0473 },
    ];

    const query = searchQuery.toLowerCase().trim();
    
    const filteredResults = mockData.filter(location => 
      location.name.toLowerCase().includes(query) ||
      location.country.toLowerCase().includes(query) ||
      location.region.toLowerCase().includes(query)
    );

    return filteredResults
      .slice(0, 8)
      .map((location, index) => ({
        id: `${location.name}-${location.country}-${index}`,
        name: location.name,
        fullName: `${location.name}, ${location.region}, ${location.country}`,
        city: location.name,
        region: location.region,
        country: location.country,
        latitude: location.lat,
        longitude: location.lng,
      }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSuggestionClick = (suggestion: LocationSuggestion) => {
    setQuery(suggestion.fullName);
    setShowSuggestions(false);
    onLocationSelect(suggestion);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && suggestions[selectedIndex]) {
          handleSuggestionClick(suggestions[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleInputBlur = (e: React.FocusEvent) => {
    // Delay hiding suggestions to allow clicking on them
    setTimeout(() => {
      if (!suggestionsRef.current?.contains(e.relatedTarget as Node)) {
        setShowSuggestions(false);
      }
    }, 200);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          placeholder={placeholder}
          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-colors"
        />
        
        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>
          ) : (
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </div>
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div 
          ref={suggestionsRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-64 overflow-y-auto"
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={suggestion.id}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none transition-colors ${
                index === selectedIndex ? 'bg-purple-50 border-l-4 border-purple-500' : ''
              } ${index === 0 ? 'rounded-t-lg' : ''} ${index === suggestions.length - 1 ? 'rounded-b-lg' : ''}`}
            >
              <div className="flex items-center">
                <svg className="w-4 h-4 text-gray-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <div className="font-medium text-gray-900">{suggestion.name}</div>
                  <div className="text-sm text-gray-500">{suggestion.region}, {suggestion.country}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {showSuggestions && suggestions.length === 0 && query.length >= 2 && !loading && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
          <div className="px-4 py-3 text-gray-500 text-center">
            No locations found for "{query}"
          </div>
        </div>
      )}
    </div>
  );
}
