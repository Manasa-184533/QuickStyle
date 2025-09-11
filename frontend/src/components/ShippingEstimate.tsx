'use client';

import { useState, useEffect } from 'react';

interface LocationData {
  latitude: number;
  longitude: number;
}

interface ShippingOption {
  id: string;
  name: string;
  price: number;
  estimatedDays: string;
  description: string;
}

interface ShippingEstimateProps {
  location: LocationData | null;
  cartTotal?: number;
}

export default function ShippingEstimate({ location, cartTotal = 0 }: ShippingEstimateProps) {
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location) {
      calculateShipping(location);
    }
  }, [location]);

  const calculateShipping = async (locationData: LocationData) => {
    setLoading(true);
    
    // Simulate API call to calculate shipping based on location
    // In a real app, you'd call your shipping provider's API
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock shipping options based on location (you can enhance this logic)
    const baseOptions: ShippingOption[] = [
      {
        id: 'standard',
        name: 'Standard Shipping',
        price: cartTotal > 50 ? 0 : 5.99,
        estimatedDays: '5-7',
        description: 'Free shipping on orders over $50'
      },
      {
        id: 'express',
        name: 'Express Shipping',
        price: 12.99,
        estimatedDays: '2-3',
        description: 'Faster delivery'
      },
      {
        id: 'overnight',
        name: 'Overnight Shipping',
        price: 24.99,
        estimatedDays: '1',
        description: 'Next business day delivery'
      }
    ];

    // Adjust pricing based on rough distance (simplified logic)
    const adjustedOptions = baseOptions.map(option => {
      // This is a simplified example - in reality you'd use proper distance calculation
      // and shipping provider APIs
      const distanceMultiplier = Math.abs(locationData.latitude - 40.7128) > 10 ? 1.2 : 1;
      
      return {
        ...option,
        price: option.id === 'standard' && option.price === 0 
          ? 0 
          : Math.round(option.price * distanceMultiplier * 100) / 100
      };
    });

    setShippingOptions(adjustedOptions);
    setSelectedOption(adjustedOptions[0].id);
    setLoading(false);
  };

  if (!location) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center">
          <svg className="w-5 h-5 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p className="text-blue-800 text-sm">
            Enable location access for accurate shipping estimates
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600 mr-2"></div>
          <p className="text-gray-600 text-sm">Calculating shipping options...</p>
        </div>
      </div>
    );
  }

  const selectedShipping = shippingOptions.find(option => option.id === selectedOption);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping Options</h3>
      
      <div className="space-y-3">
        {shippingOptions.map((option) => (
          <label
            key={option.id}
            className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
              selectedOption === option.id
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="radio"
              name="shipping"
              value={option.id}
              checked={selectedOption === option.id}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="mr-3 text-purple-600"
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-900">{option.name}</span>
                <span className="font-semibold text-gray-900">
                  {option.price === 0 ? 'FREE' : `$${option.price.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-sm text-gray-600">{option.description}</span>
                <span className="text-sm text-gray-500">{option.estimatedDays} business days</span>
              </div>
            </div>
          </label>
        ))}
      </div>

      {selectedShipping && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <div>
              <p className="text-green-800 font-medium">
                {selectedShipping.name} selected
              </p>
              <p className="text-green-700 text-sm">
                Estimated delivery: {selectedShipping.estimatedDays} business days
                {selectedShipping.price === 0 ? ' • FREE' : ` • $${selectedShipping.price.toFixed(2)}`}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
