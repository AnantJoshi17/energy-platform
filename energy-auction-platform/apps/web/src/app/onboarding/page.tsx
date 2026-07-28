"use client";

import React, { useState } from 'react';

const ROLES = [
  { id: 'solar_plant', title: 'Solar Plant', icon: 'âï¸', description: 'Large-scale solar energy producer' },
  { id: 'factory', title: 'Factory', icon: 'ð­', description: 'Industrial energy consumer' },
  { id: 'regular_house', title: 'Regular House', icon: 'ð ', description: 'Residential prosumer' },
  { id: 'battery_storage', title: 'Battery Storage', icon: 'ð', description: 'Energy storage facility' },
  { id: 'main_grid', title: 'Main Grid', icon: 'â¡', description: 'Central energy distribution network' }
];

export default function OnboardingPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ role: selectedRole }),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      window.location.href = '/dashboard/overview';
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <div className="max-w-3xl w-full space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Select Your Role</h2>
          <p className="mt-2 text-sm text-gray-600">
            Choose the entity type that best describes your participation in the energy market.
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ROLES.map((role) => (
              <div
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={'cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center text-center transition-all ' + (selectedRole === role.id ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50')}
              >
                <div className="text-4xl mb-3">{role.icon}</div>
                <h3 className="text-lg font-medium text-gray-900">{role.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{role.description}</p>
              </div>
            ))}
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center font-medium bg-red-50 p-3 rounded-md">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={!selectedRole || isLoading}
              className={'w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white transition-colors ' + (!selectedRole || isLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500')}
            >
              {isLoading ? 'Saving...' : 'Continue to Dashboard'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
