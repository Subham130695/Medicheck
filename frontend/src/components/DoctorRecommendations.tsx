import React, { useState, useEffect } from 'react';

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  clinicName: string;
  address: string;
  phone?: string;
  rating?: number;
  distance?: number;
  location: {
    lat: number;
    lng: number;
  };
  website?: string;
  availability?: string;
  disclaimer?: string;
}

interface DoctorRecommendationsProps {
  disease: string;
  onClose?: () => void;
}

const DoctorRecommendations: React.FC<DoctorRecommendationsProps> = ({ disease, onClose }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState('');
  const [filters, setFilters] = useState({
    minRating: 0,
    maxDistance: 10,
    availability: 'all'
  });

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          // Reverse geocode to get city name
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
            .then(response => response.json())
            .then(data => {
              const city = data.address?.city || data.address?.town || data.address?.village || 'Your Location';
              setLocation(city);
            })
            .catch(() => setLocation('Your Location'));
        },
        () => setLocation('Your Location')
      );
    } else {
      setLocation('Your Location');
    }
  }, []);

  // Fetch doctor recommendations
  const fetchDoctors = async () => {
    if (!location || location === 'Your Location') {
      setError('Please enter your location to find doctors');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`http://localhost:3001/api/doctors/recommendations?disease=${encodeURIComponent(disease)}&location=${encodeURIComponent(location)}&radius=10000&maxResults=15`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch doctor recommendations');
      }

      const data = await response.json();
      
      if (data.success) {
        setDoctors(data.data.doctors);
      } else {
        throw new Error(data.error || 'Failed to fetch doctors');
      }
    } catch (err) {
      console.error('Error fetching doctors:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch doctor recommendations');
      
      // Use mock data as fallback
      setDoctors(getMockDoctors());
    } finally {
      setLoading(false);
    }
  };

  // Mock data for development/testing
  const getMockDoctors = (): Doctor[] => {
    const specialists = getSpecialistForDisease(disease);
    return [
      {
        id: 'mock-1',
        name: 'Dr. Sarah Johnson',
        specialization: specialists[0],
        clinicName: 'City Medical Center',
        address: `123 Main St, ${location}`,
        phone: '+1-555-0123',
        rating: 4.8,
        distance: 0.5,
        location: { lat: 40.7128, lng: -74.0060 },
        website: 'https://example.com',
        availability: 'Open Now'
      },
      {
        id: 'mock-2',
        name: 'Dr. Michael Chen',
        specialization: specialists[0],
        clinicName: 'Downtown Healthcare',
        address: `456 Oak Ave, ${location}`,
        phone: '+1-555-0456',
        rating: 4.6,
        distance: 1.2,
        location: { lat: 40.7140, lng: -74.0080 },
        website: 'https://example.com',
        availability: 'Open Now'
      },
      {
        id: 'mock-3',
        name: 'Dr. Emily Rodriguez',
        specialization: specialists[0],
        clinicName: 'Community Medical Group',
        address: `789 Pine St, ${location}`,
        phone: '+1-555-0789',
        rating: 4.9,
        distance: 2.1,
        location: { lat: 40.7100, lng: -74.0040 },
        website: 'https://example.com',
        availability: 'Closed'
      },
      {
        id: 'mock-4',
        name: 'Dr. James Wilson',
        specialization: specialists[1] || specialists[0],
        clinicName: 'Metro Health Clinic',
        address: `321 Elm St, ${location}`,
        phone: '+1-555-0321',
        rating: 4.7,
        distance: 3.0,
        location: { lat: 40.7160, lng: -74.0020 },
        website: 'https://example.com',
        availability: 'Open Now'
      }
    ];
  };

  // Map disease to specialists
  const getSpecialistForDisease = (disease: string): string[] => {
    const diseaseMap: { [key: string]: string[] } = {
      'heart disease': ['Cardiologist', 'Cardiac Surgeon'],
      'chest pain': ['Cardiologist', 'Emergency Medicine'],
      'diabetes': ['Endocrinologist', 'Diabetologist'],
      'asthma': ['Pulmonologist', 'Allergist'],
      'headache': ['Neurologist', 'Headache Specialist'],
      'skin rash': ['Dermatologist'],
      'joint pain': ['Orthopedist', 'Rheumatologist'],
      'anxiety': ['Psychiatrist', 'Psychologist'],
      'depression': ['Psychiatrist', 'Psychologist']
    };

    const normalizedDisease = disease.toLowerCase();
    for (const [key, specialists] of Object.entries(diseaseMap)) {
      if (normalizedDisease.includes(key) || key.includes(normalizedDisease)) {
        return specialists;
      }
    }
    
    return ['Internal Medicine', 'Family Medicine'];
  };

  // Filter doctors based on criteria
  const filteredDoctors = doctors.filter(doctor => {
    if (filters.minRating > 0 && (doctor.rating || 0) < filters.minRating) return false;
    if (filters.maxDistance < 10 && (doctor.distance || 0) > filters.maxDistance) return false;
    if (filters.availability === 'open' && doctor.availability !== 'Open Now') return false;
    return true;
  });

  // Handle location input change
  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e.target.value);
  };

  // Handle search
  const handleSearch = () => {
    fetchDoctors();
  };

  // Handle filter changes
  const handleFilterChange = (filter: string, value: number | string) => {
    setFilters(prev => ({ ...prev, [filter]: value }));
  };

  // Get rating stars
  const getRatingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    
    if (hasHalfStar) {
      stars.push('⭐');
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push('☆');
    }
    
    return stars.join('');
  };

  // Get distance in readable format
  const formatDistance = (distance: number) => {
    if (distance < 1) {
      return `${Math.round(distance * 1000)}m`;
    }
    return `${distance.toFixed(1)}km`;
  };

  return (
    <div className="doctor-recommendations">
      {/* Header */}
      <div className="recommendations-header">
        <h2 className="header-title">
          🏥 Doctor Recommendations for {disease}
        </h2>
        <p className="header-subtitle">
          Find the right specialist in your area
        </p>
        {onClose && (
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        )}
      </div>

      {/* Location Input */}
      <div className="location-section">
        <div className="location-input-group">
          <label className="location-label">📍 Your Location</label>
          <div className="location-input-wrapper">
            <input
              type="text"
              className="location-input"
              value={location}
              onChange={handleLocationChange}
              placeholder="Enter your city, zip code, or address"
            />
            <button 
              className="search-btn"
              onClick={handleSearch}
              disabled={loading || !location || location === 'Your Location'}
            >
              {loading ? '🔍 Searching...' : '🔍 Search'}
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      {doctors.length > 0 && (
        <div className="filters-section">
          <h3 className="filters-title">🔍 Filters</h3>
          <div className="filters-grid">
            <div className="filter-group">
              <label>Minimum Rating</label>
              <select 
                value={filters.minRating} 
                onChange={(e) => handleFilterChange('minRating', Number(e.target.value))}
                className="filter-select"
              >
                <option value={0}>Any Rating</option>
                <option value={3}>3+ Stars</option>
                <option value={4}>4+ Stars</option>
                <option value={4.5}>4.5+ Stars</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Max Distance</label>
              <select 
                value={filters.maxDistance} 
                onChange={(e) => handleFilterChange('maxDistance', Number(e.target.value))}
                className="filter-select"
              >
                <option value={5}>5km</option>
                <option value={10}>10km</option>
                <option value={25}>25km</option>
                <option value={50}>50km</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Availability</label>
              <select 
                value={filters.availability} 
                onChange={(e) => handleFilterChange('availability', e.target.value)}
                className="filter-select"
              >
                <option value="all">All</option>
                <option value="open">Open Now</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading-state">
          <div className="loading-spinner">🔍</div>
          <p>Searching for doctors in your area...</p>
        </div>
      )}

      {/* Results */}
      {!loading && doctors.length > 0 && (
        <div className="results-section">
          <div className="results-header">
            <h3 className="results-title">
              Found {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''}
            </h3>
            <p className="results-subtitle">
              Showing results for {disease} specialists near {location}
            </p>
          </div>

          <div className="doctors-grid">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <div className="doctor-header">
                  <div className="doctor-avatar">
                    👨‍⚕️
                  </div>
                  <div className="doctor-info">
                    <h4 className="doctor-name">{doctor.name}</h4>
                    <p className="doctor-specialization">{doctor.specialization}</p>
                    <p className="doctor-clinic">{doctor.clinicName}</p>
                  </div>
                  <div className="doctor-rating">
                    <div className="rating-stars">
                      {getRatingStars(doctor.rating || 0)}
                    </div>
                    <span className="rating-number">{doctor.rating?.toFixed(1) || 'N/A'}</span>
                  </div>
                </div>

                <div className="doctor-details">
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span className="detail-text">{doctor.address}</span>
                  </div>
                  
                  {doctor.distance && (
                    <div className="detail-item">
                      <span className="detail-icon">📏</span>
                      <span className="detail-text">{formatDistance(doctor.distance)} away</span>
                    </div>
                  )}
                  
                  {doctor.phone && (
                    <div className="detail-item">
                      <span className="detail-icon">📞</span>
                      <span className="detail-text">{doctor.phone}</span>
                    </div>
                  )}
                  
                  <div className="detail-item">
                    <span className="detail-icon">🕒</span>
                    <span className={`detail-text availability-${doctor.availability === 'Open Now' ? 'open' : 'closed'}`}>
                      {doctor.availability || 'Unknown'}
                    </span>
                  </div>
                </div>

                {doctor.disclaimer && (
                  <div className="doctor-disclaimer">
                    <div className="disclaimer-icon">ℹ️</div>
                    <p className="disclaimer-text">{doctor.disclaimer}</p>
                  </div>
                )}
                <div className="doctor-actions">
                  {doctor.website && doctor.website !== 'Check hospital website' && (
                    <a 
                      href={doctor.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="action-btn website-btn"
                    >
                      🌐 Website
                    </a>
                  )}
                  <button className="action-btn primary-btn">
                    📞 Contact Hospital
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {!loading && doctors.length === 0 && !error && (
        <div className="no-results">
          <div className="no-results-icon">🏥</div>
          <h3>No doctors found</h3>
          <p>Try adjusting your location or search criteria</p>
        </div>
      )}

      {/* Styles */}
      <style jsx>{`
        .doctor-recommendations {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .recommendations-header {
          text-align: center;
          margin-bottom: 2rem;
          position: relative;
        }

        .header-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #4fc3f7, #29b6f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .header-subtitle {
          color: #b3c6e0;
          font-size: 1.2rem;
          margin-bottom: 1rem;
        }

        .close-btn {
          position: absolute;
          top: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: scale(1.1);
        }

        .location-section {
          margin-bottom: 2rem;
        }

        .location-input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .location-label {
          color: #e3f2fd;
          font-weight: 600;
          font-size: 1.1rem;
        }

        .location-input-wrapper {
          display: flex;
          gap: 1rem;
        }

        .location-input {
          flex: 1;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 1rem;
          color: #ffffff;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .location-input:focus {
          outline: none;
          border-color: #2196f3;
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.1);
        }

        .location-input::placeholder {
          color: #90caf9;
        }

        .search-btn {
          background: linear-gradient(135deg, #2196f3, #1976d2);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .search-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(33, 150, 243, 0.3);
        }

        .search-btn:disabled {
          background: rgba(255, 255, 255, 0.2);
          cursor: not-allowed;
        }

        .filters-section {
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .filters-title {
          color: #64b5f6;
          font-size: 1.3rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .filters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .filter-group label {
          color: #e3f2fd;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .filter-select {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          padding: 0.5rem;
          color: #ffffff;
          font-size: 0.9rem;
        }

        .filter-select:focus {
          outline: none;
          border-color: #2196f3;
        }

        .error-message {
          background: rgba(244, 67, 54, 0.1);
          border: 1px solid rgba(244, 67, 54, 0.3);
          border-radius: 10px;
          padding: 1rem;
          margin-bottom: 1rem;
          color: #f44336;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .error-icon {
          font-size: 1.2rem;
        }

        .loading-state {
          text-align: center;
          padding: 3rem;
          color: #64b5f6;
        }

        .loading-spinner {
          font-size: 3rem;
          margin-bottom: 1rem;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .results-section {
          margin-top: 2rem;
        }

        .results-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .results-title {
          color: #ffffff;
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .results-subtitle {
          color: #b3c6e0;
          font-size: 1.1rem;
        }

        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 1.5rem;
        }

        .doctor-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 1.5rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .doctor-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #4fc3f7, #29b6f6);
        }

        .doctor-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        .doctor-header {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .doctor-avatar {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #4fc3f7, #29b6f6);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          flex-shrink: 0;
        }

        .doctor-info {
          flex: 1;
        }

        .doctor-name {
          color: #ffffff;
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .doctor-specialization {
          color: #4fc3f7;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .doctor-clinic {
          color: #b3c6e0;
          font-size: 0.9rem;
        }

        .doctor-rating {
          text-align: right;
          flex-shrink: 0;
        }

        .rating-stars {
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .rating-number {
          color: #4fc3f7;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .doctor-details {
          margin-bottom: 1.5rem;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .detail-icon {
          font-size: 1.1rem;
          width: 20px;
          text-align: center;
        }

        .detail-text {
          color: #e3f2fd;
          font-size: 0.95rem;
        }

        .availability-open {
          color: #4caf50;
          font-weight: 600;
        }

        .availability-closed {
          color: #f44336;
          font-weight: 600;
        }

        .doctor-actions {
          display: flex;
          gap: 1rem;
        }

        .action-btn {
          flex: 1;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          text-align: center;
          border: none;
          font-size: 0.9rem;
        }

        .website-btn {
          background: rgba(255, 255, 255, 0.1);
          color: #64b5f6;
          border: 1px solid rgba(100, 181, 246, 0.3);
        }

        .website-btn:hover {
          background: rgba(100, 181, 246, 0.1);
          border-color: #64b5f6;
        }

        .primary-btn {
          background: linear-gradient(135deg, #4caf50, #388e3c);
          color: white;
        }

        .primary-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(76, 175, 80, 0.3);
        }

        .doctor-disclaimer {
          background: rgba(255, 193, 7, 0.1);
          border: 1px solid rgba(255, 193, 7, 0.3);
          border-radius: 8px;
          padding: 0.75rem;
          margin-bottom: 1rem;
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .disclaimer-icon {
          font-size: 1rem;
          flex-shrink: 0;
          margin-top: 0.1rem;
        }

        .disclaimer-text {
          color: #ffc107;
          font-size: 0.85rem;
          margin: 0;
          line-height: 1.4;
        }

        .no-results {
          text-align: center;
          padding: 3rem;
          color: #90caf9;
        }

        .no-results-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .no-results h3 {
          color: #ffffff;
          margin-bottom: 0.5rem;
        }

        @media (max-width: 768px) {
          .doctor-recommendations {
            padding: 1rem;
          }

          .header-title {
            font-size: 2rem;
          }

          .location-input-wrapper {
            flex-direction: column;
          }

          .doctors-grid {
            grid-template-columns: 1fr;
          }

          .doctor-card {
            padding: 1rem;
          }

          .doctor-header {
            flex-direction: column;
            text-align: center;
          }

          .doctor-rating {
            text-align: center;
          }

          .doctor-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default DoctorRecommendations;
