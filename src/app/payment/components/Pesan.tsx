'use client';

import { useState } from 'react';
import { useAppContext } from '@/lib/AppContext';

export default function Pesan() {
  const { state, dispatch } = useAppContext();
  const { bookerData, travelerData } = state;

  const [formData, setFormData] = useState({
    booker: {
      firstName: bookerData.firstName,
      lastName: bookerData.lastName,
      phone: bookerData.phone,
      email: bookerData.email
    },
    traveler: {
      title: travelerData.title,
      firstName: travelerData.firstName,
      lastName: travelerData.lastName,
      dateOfBirth: {
        day: travelerData.dateOfBirth.day,
        month: travelerData.dateOfBirth.month,
        year: travelerData.dateOfBirth.year
      },
      email: travelerData.email
    }
  });

  const handleBookerChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      booker: {
        ...formData.booker,
        [field]: value
      }
    });
  };

  const handleTravelerChange = (field: string, value: string) => {
    if (field === 'day' || field === 'month' || field === 'year') {
      setFormData({
        ...formData,
        traveler: {
          ...formData.traveler,
          dateOfBirth: {
            ...formData.traveler.dateOfBirth,
            [field]: value
          }
        }
      });
    } else {
      setFormData({
        ...formData,
        traveler: {
          ...formData.traveler,
          [field]: value
        }
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Update context with form data
    dispatch({
      type: 'UPDATE_BOOKER_DATA',
      payload: {
        firstName: formData.booker.firstName,
        lastName: formData.booker.lastName,
        phone: formData.booker.phone,
        email: formData.booker.email
      }
    });

    dispatch({
      type: 'UPDATE_TRAVELER_DATA',
      payload: {
        title: formData.traveler.title as 'Mr' | 'Mrs' | 'Ms' | 'Dr',
        firstName: formData.traveler.firstName,
        lastName: formData.traveler.lastName,
        dateOfBirth: {
          day: formData.traveler.dateOfBirth.day,
          month: formData.traveler.dateOfBirth.month,
          year: formData.traveler.dateOfBirth.year
        },
        email: formData.traveler.email
      }
    });

    // Navigate to next step
    dispatch({ type: 'SET_CURRENT_STEP', payload: 'review' });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-sm">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">Pesan - Review - Bayar - E-Tiket</h1>
      </div>
      
      <form onSubmit={handleSubmit}>
        {/* Data Pemesan Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Data Pemesan</h2>
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-gray-700 mb-2">Data Pemesan ( untuk E-Tiket/Voucher )</h3>
              
              <div className="mb-4">
                <label htmlFor="bookerFullName" className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Depan & Tengah ( Jika Ada )
                </label>
                <input
                  type="text"
                  id="bookerFullName"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.booker.firstName}
                  onChange={(e) => handleBookerChange('firstName', e.target.value)}
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="bookerLastName" className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Belakang
                </label>
                <input
                  type="text"
                  id="bookerLastName"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.booker.lastName}
                  onChange={(e) => handleBookerChange('lastName', e.target.value)}
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="bookerPhone" className="block text-sm font-medium text-gray-700 mb-1">
                  No. Handphone
                </label>
                <div className="flex">
                  <div className="flex-none w-16">
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-l-md px-3 py-2 bg-gray-100"
                      value="+62"
                      disabled
                    />
                  </div>
                  <input
                    type="tel"
                    id="bookerPhone"
                    className="flex-grow border border-gray-300 rounded-r-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.booker.phone}
                    onChange={(e) => handleBookerChange('phone', e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label htmlFor="bookerEmail" className="block text-sm font-medium text-gray-700 mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  id="bookerEmail"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.booker.email}
                  onChange={(e) => handleBookerChange('email', e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="flex justify-center">
              <button
                type="button"
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
        
        {/* Data Traveler Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Data Traveler</h2>
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-gray-700 mb-2">Person 1</h3>
              
              <div className="mb-4">
                <label htmlFor="travelerFullName" className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Depan & Tengah ( Jika Ada )
                </label>
                <div className="flex">
                  <div className="flex-none w-16">
                    <select
                      className="w-full border border-gray-300 rounded-l-md px-2 py-2 focus:ring-blue-500 focus:border-blue-500"
                      value={formData.traveler.title}
                      onChange={(e) => handleTravelerChange('title', e.target.value)}
                    >
                      <option value="Mr">Mr</option>
                      <option value="Mrs">Mrs</option>
                      <option value="Ms">Ms</option>
                      <option value="Dr">Dr</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    id="travelerFullName"
                    className="flex-grow border border-gray-300 rounded-r-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.traveler.firstName}
                    onChange={(e) => handleTravelerChange('firstName', e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label htmlFor="travelerLastName" className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Belakang
                </label>
                <input
                  type="text"
                  id="travelerLastName"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.traveler.lastName}
                  onChange={(e) => handleTravelerChange('lastName', e.target.value)}
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="travelerDOB" className="block text-sm font-medium text-gray-700 mb-1">
                  Tanggal Lahir
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="DD"
                    className="w-1/3 border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.traveler.dateOfBirth.day}
                    onChange={(e) => handleTravelerChange('day', e.target.value)}
                    required
                    maxLength={2}
                  />
                  <input
                    type="text"
                    placeholder="MM"
                    className="w-1/3 border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.traveler.dateOfBirth.month}
                    onChange={(e) => handleTravelerChange('month', e.target.value)}
                    required
                    maxLength={2}
                  />
                  <input
                    type="text"
                    placeholder="YYYY"
                    className="w-1/3 border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                    value={formData.traveler.dateOfBirth.year}
                    onChange={(e) => handleTravelerChange('year', e.target.value)}
                    required
                    maxLength={4}
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label htmlFor="travelerEmail" className="block text-sm font-medium text-gray-700 mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  id="travelerEmail"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  value={formData.traveler.email}
                  onChange={(e) => handleTravelerChange('email', e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="flex justify-center">
              <button
                type="button"
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center mt-8">
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Lanjutkan
          </button>
        </div>
      </form>
    </div>
  );
}