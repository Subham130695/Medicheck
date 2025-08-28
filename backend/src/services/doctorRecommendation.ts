import axios from 'axios';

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
}

export interface DoctorSearchParams {
  disease: string;
  location: string;
  radius?: number; // in meters
  maxResults?: number;
}

export class DoctorRecommendationService {
  private static readonly GOOGLE_API_KEY = process.env.GOOGLE_PLACES_API_KEY || 'your-api-key-here';
  private static readonly GOOGLE_PLACES_BASE_URL = 'https://maps.googleapis.com/maps/api/place';

  // Disease to Specialist mapping
  private static readonly DISEASE_SPECIALIST_MAP: { [key: string]: string[] } = {
    // Cardiovascular
    'heart disease': ['cardiologist', 'cardiac surgeon'],
    'chest pain': ['cardiologist', 'emergency medicine'],
    'hypertension': ['cardiologist', 'internal medicine'],
    'arrhythmia': ['cardiologist', 'electrophysiologist'],
    
    // Respiratory
    'asthma': ['pulmonologist', 'allergist'],
    'pneumonia': ['pulmonologist', 'internal medicine'],
    'bronchitis': ['pulmonologist', 'internal medicine'],
    'cough': ['pulmonologist', 'internal medicine'],
    
    // Gastrointestinal
    'diabetes': ['endocrinologist', 'diabetologist'],
    'thyroid': ['endocrinologist'],
    'stomach pain': ['gastroenterologist', 'internal medicine'],
    'ulcer': ['gastroenterologist'],
    'liver disease': ['hepatologist', 'gastroenterologist'],
    
    // Neurological
    'headache': ['neurologist', 'headache specialist'],
    'migraine': ['neurologist', 'headache specialist'],
    'seizure': ['neurologist', 'epileptologist'],
    'stroke': ['neurologist', 'stroke specialist'],
    'parkinson': ['neurologist', 'movement disorder specialist'],
    
    // Dermatological
    'skin rash': ['dermatologist'],
    'acne': ['dermatologist'],
    'psoriasis': ['dermatologist'],
    'eczema': ['dermatologist'],
    'mole': ['dermatologist'],
    
    // Orthopedic
    'joint pain': ['orthopedist', 'rheumatologist'],
    'back pain': ['orthopedist', 'spine specialist'],
    'arthritis': ['rheumatologist', 'orthopedist'],
    'fracture': ['orthopedist', 'trauma surgeon'],
    
    // Mental Health
    'anxiety': ['psychiatrist', 'psychologist'],
    'depression': ['psychiatrist', 'psychologist'],
    'insomnia': ['psychiatrist', 'sleep specialist'],
    'stress': ['psychiatrist', 'psychologist'],
    
    // Women's Health
    'pregnancy': ['obstetrician', 'gynecologist'],
    'menstrual': ['gynecologist'],
    'breast': ['gynecologist', 'breast surgeon'],
    
    // Pediatric
    'child fever': ['pediatrician'],
    'child cough': ['pediatrician'],
    'child rash': ['pediatrician'],
    
    // General
    'fever': ['internal medicine', 'family medicine'],
    'fatigue': ['internal medicine', 'family medicine'],
    'weight loss': ['internal medicine', 'endocrinologist'],
    'infection': ['internal medicine', 'infectious disease specialist'],
    
    // Rare Conditions
    'rhabdomyitis': ['neurologist', 'internal medicine', 'rheumatologist'],
    'hpr': ['internal medicine', 'family medicine']
  };

  /**
   * Get specialist doctors based on disease and location
   */
  static async getSpecialistDoctors(params: DoctorSearchParams): Promise<Doctor[]> {
    try {
      const { disease, location, radius = 5000, maxResults = 10 } = params;
      
        // Map disease to specialists
  const specialists = this.mapDiseaseToSpecialists(disease);
  if (specialists.length === 0) {
    console.log(`No specialist mapping found for disease: ${disease}, using default specialists`);
  }

      // Check if we have a valid Google API key
      if (!this.GOOGLE_API_KEY || this.GOOGLE_API_KEY === 'your-api-key-here') {
        console.log('No Google API key configured, using mock data');
        return this.getMockDoctors(disease, location);
      }

      try {
        // Get coordinates for the location
        const coordinates = await this.getLocationCoordinates(location);
        
        // Search for doctors using Google Places API
        const doctors = await this.searchDoctorsBySpecialty(specialists, coordinates, radius, maxResults);
        
        if (doctors.length > 0) {
          return doctors;
        } else {
          console.log('No doctors found via API, falling back to mock data');
          return this.getMockDoctors(disease, location);
        }
      } catch (apiError) {
        console.log('API call failed, using mock data:', apiError.message);
        return this.getMockDoctors(disease, location);
      }
    } catch (error) {
      console.error('Error getting specialist doctors:', error);
      // Final fallback to mock data
      return this.getMockDoctors(disease, location);
    }
  }

  /**
   * Map disease to appropriate medical specialists
   */
  private static mapDiseaseToSpecialists(disease: string): string[] {
    const normalizedDisease = disease.toLowerCase().trim();
    
    // Direct match
    if (this.DISEASE_SPECIALIST_MAP[normalizedDisease]) {
      return this.DISEASE_SPECIALIST_MAP[normalizedDisease];
    }
    
    // Partial match
    for (const [key, specialists] of Object.entries(this.DISEASE_SPECIALIST_MAP)) {
      if (normalizedDisease.includes(key) || key.includes(normalizedDisease)) {
        return specialists;
      }
    }
    
    // Default to general practitioners if no match found
    return ['internal medicine', 'family medicine'];
  }

  /**
   * Get coordinates for a location string
   */
  private static async getLocationCoordinates(location: string): Promise<{ lat: number; lng: number }> {
    try {
      const response = await axios.get(
        `${this.GOOGLE_PLACES_BASE_URL}/geocode/json`,
        {
          params: {
            address: location,
            key: this.GOOGLE_API_KEY
          }
        }
      );

      if (response.data.status === 'OK' && response.data.results.length > 0) {
        const { lat, lng } = response.data.results[0].geometry.location;
        return { lat, lng };
      }
      
      throw new Error(`Geocoding failed for location: ${location}`);
    } catch (error) {
      console.error('Geocoding error:', error);
      // Fallback to default coordinates (can be customized)
      return { lat: 40.7128, lng: -74.0060 }; // New York default
    }
  }

  /**
   * Search for doctors by specialty using Google Places API
   */
  private static async searchDoctorsBySpecialty(
    specialists: string[],
    coordinates: { lat: number; lng: number },
    radius: number,
    maxResults: number
  ): Promise<Doctor[]> {
    const allDoctors: Doctor[] = [];
    
    for (const specialty of specialists) {
      try {
        const doctors = await this.searchGooglePlaces(specialty, coordinates, radius, maxResults);
        allDoctors.push(...doctors);
      } catch (error) {
        console.error(`Error searching for ${specialty}:`, error);
      }
    }
    
    // Remove duplicates and sort by rating/distance
    const uniqueDoctors = this.removeDuplicates(allDoctors);
    return uniqueDoctors
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, maxResults);
  }

  /**
   * Search Google Places API for medical professionals
   */
  private static async searchGooglePlaces(
    specialty: string,
    coordinates: { lat: number; lng: number },
    radius: number,
    maxResults: number
  ): Promise<Doctor[]> {
    try {
      const response = await axios.get(
        `${this.GOOGLE_PLACES_BASE_URL}/nearbysearch/json`,
        {
          params: {
            location: `${coordinates.lat},${coordinates.lng}`,
            radius: radius,
            type: 'health',
            keyword: `${specialty} doctor`,
            key: this.GOOGLE_API_KEY
          }
        }
      );

      if (response.data.status === 'OK') {
        return response.data.results.map((place: any) => this.mapGooglePlaceToDoctor(place, specialty));
      }
      
      return [];
    } catch (error) {
      console.error('Google Places API error:', error);
      return [];
    }
  }

  /**
   * Map Google Places result to Doctor object
   */
  private static mapGooglePlaceToDoctor(place: any, specialty: string): Doctor {
    return {
      id: place.place_id,
      name: place.name,
      specialization: specialty,
      clinicName: place.name,
      address: place.vicinity || 'Address not available',
      phone: place.formatted_phone_number,
      rating: place.rating,
      distance: place.distance,
      location: {
        lat: place.geometry.location.lat,
        lng: place.geometry.location.lng
      },
      website: place.website,
      availability: place.opening_hours?.open_now ? 'Open Now' : 'Closed'
    };
  }

  /**
   * Remove duplicate doctors based on place_id
   */
  private static removeDuplicates(doctors: Doctor[]): Doctor[] {
    const seen = new Set();
    return doctors.filter(doctor => {
      if (seen.has(doctor.id)) {
        return false;
      }
      seen.add(doctor.id);
      return true;
    });
  }

  /**
   * Get detailed information about a specific doctor
   */
  static async getDoctorDetails(placeId: string): Promise<Doctor | null> {
    try {
      const response = await axios.get(
        `${this.GOOGLE_PLACES_BASE_URL}/details/json`,
        {
          params: {
            place_id: placeId,
            fields: 'name,formatted_address,formatted_phone_number,rating,website,opening_hours,geometry',
            key: this.GOOGLE_API_KEY
          }
        }
      );

      if (response.data.status === 'OK') {
        const place = response.data.result;
        return {
          id: place.place_id,
          name: place.name,
          specialization: 'Medical Professional',
          clinicName: place.name,
          address: place.formatted_address,
          phone: place.formatted_phone_number,
          rating: place.rating,
          location: {
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng
          },
          website: place.website,
          availability: place.opening_hours?.open_now ? 'Open Now' : 'Closed'
        };
      }
      
      return null;
    } catch (error) {
      console.error('Error getting doctor details:', error);
      return null;
    }
  }

  /**
   * Mock data for development/testing when API is not available
   */
  static getMockDoctors(disease: string, location: string): Doctor[] {
    const specialists = this.mapDiseaseToSpecialists(disease);
    const mockDoctors: Doctor[] = [
      {
        id: 'mock-1',
        name: 'Dr. Sarah Johnson',
        specialization: specialists[0] || 'Internal Medicine',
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
        specialization: specialists[0] || 'Internal Medicine',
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
        specialization: specialists[0] || 'Internal Medicine',
        clinicName: 'Community Medical Group',
        address: `789 Pine St, ${location}`,
        phone: '+1-555-0789',
        rating: 4.9,
        distance: 2.1,
        location: { lat: 40.7100, lng: -74.0040 },
        website: 'https://example.com',
        availability: 'Closed'
      }
    ];
    
    return mockDoctors;
  }
}
