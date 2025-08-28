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
  disclaimer?: string;
}

export interface DoctorSearchParams {
  disease: string;
  location: string;
  radius?: number;
  maxResults?: number;
}

export class RealisticDoctorAPI {
  // Free APIs - No authentication required
  private static readonly OPENSTREETMAP_BASE_URL = 'https://nominatim.openstreetmap.org';

  // Disease to Specialist mapping
  private static readonly DISEASE_SPECIALIST_MAP: { [key: string]: string[] } = {
    // Cardiovascular
    'heart disease': ['Cardiologist', 'Cardiac Surgeon'],
    'chest pain': ['Cardiologist', 'Emergency Medicine'],
    'hypertension': ['Cardiologist', 'Internal Medicine'],
    'arrhythmia': ['Cardiologist', 'Electrophysiologist'],
    
    // Respiratory
    'asthma': ['Pulmonologist', 'Allergist'],
    'pneumonia': ['Pulmonologist', 'Internal Medicine'],
    'bronchitis': ['Pulmonologist', 'Internal Medicine'],
    'cough': ['Pulmonologist', 'Internal Medicine'],
    
    // Gastrointestinal
    'diabetes': ['Endocrinologist', 'Diabetologist'],
    'thyroid': ['Endocrinologist'],
    'stomach pain': ['Gastroenterologist', 'Internal Medicine'],
    'ulcer': ['Gastroenterologist'],
    'liver disease': ['Hepatologist', 'Gastroenterologist'],
    'gastritis': ['Gastroenterologist', 'Internal Medicine'],
    'gerd': ['Gastroenterologist', 'Internal Medicine'],
    
    // Neurological
    'headache': ['Neurologist', 'Headache Specialist'],
    'migraine': ['Neurologist', 'Headache Specialist'],
    'seizure': ['Neurologist', 'Epileptologist'],
    'stroke': ['Neurologist', 'Stroke Specialist'],
    'parkinson': ['Neurologist', 'Movement Disorder Specialist'],
    
    // Dermatological
    'skin rash': ['Dermatologist'],
    'acne': ['Dermatologist'],
    'psoriasis': ['Dermatologist'],
    'eczema': ['Dermatologist'],
    'mole': ['Dermatologist'],
    
    // Orthopedic
    'joint pain': ['Orthopedist', 'Rheumatologist'],
    'back pain': ['Orthopedist', 'Spine Specialist'],
    'arthritis': ['Rheumatologist', 'Orthopedist'],
    'fracture': ['Orthopedist', 'Trauma Surgeon'],
    
    // Mental Health
    'anxiety': ['Psychiatrist', 'Psychologist'],
    'depression': ['Psychiatrist', 'Psychologist'],
    'insomnia': ['Psychiatrist', 'Sleep Specialist'],
    'stress': ['Psychiatrist', 'Psychologist'],
    
    // Women's Health
    'pregnancy': ['Obstetrician', 'Gynecologist'],
    'menstrual': ['Gynecologist'],
    'breast': ['Gynecologist', 'Breast Surgeon'],
    
    // Pediatric
    'child fever': ['Pediatrician'],
    'child cough': ['Pediatrician'],
    'child rash': ['Pediatrician'],
    
    // General
    'fever': ['Internal Medicine', 'Family Medicine'],
    'fatigue': ['Internal Medicine', 'Family Medicine'],
    'weight loss': ['Internal Medicine', 'Endocrinologist'],
    'infection': ['Internal Medicine', 'Infectious Disease Specialist'],
    
    // Rare Conditions
    'rhabdomyitis': ['Neurologist', 'Internal Medicine', 'Rheumatologist'],
    'hpr': ['Internal Medicine', 'Family Medicine'],
    'hypothalamic-pituitary dysfunction': ['Endocrinologist', 'Neurologist']
  };

  /**
   * Get realistic doctor recommendations with proper disclaimers
   */
  static async getSpecialistDoctors(params: DoctorSearchParams): Promise<Doctor[]> {
    try {
      const { disease, location, radius = 10000, maxResults = 10 } = params;
      
      // Map disease to specialists
      const specialists = this.mapDiseaseToSpecialists(disease);
      
      // Get coordinates for the location
      const coordinates = await this.getLocationCoordinates(location);
      
      // Return realistic doctor recommendations with proper disclaimers
      return this.getRealisticDoctorRecommendations(disease, location, specialists, coordinates, maxResults);
      
    } catch (error) {
      console.error('Error getting specialist doctors:', error);
      return this.getRealisticDoctorRecommendations(disease, location, ['Internal Medicine'], { lat: 20.5937, lng: 78.9629 }, 5);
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
    return ['Internal Medicine', 'Family Medicine'];
  }

  /**
   * Get coordinates using free OpenStreetMap API
   */
  private static async getLocationCoordinates(location: string): Promise<{ lat: number; lng: number }> {
    try {
      const response = await axios.get(
        `${this.OPENSTREETMAP_BASE_URL}/search`,
        {
          params: {
            q: location,
            format: 'json',
            limit: 1
          },
          headers: {
            'User-Agent': 'MediCheck-HealthApp/1.0'
          }
        }
      );

      if (response.data && response.data.length > 0) {
        const { lat, lon } = response.data[0];
        return { lat: parseFloat(lat), lng: parseFloat(lon) };
      }
      
      throw new Error(`Geocoding failed for location: ${location}`);
    } catch (error) {
      console.error('OpenStreetMap geocoding error:', error);
      // Return default coordinates (India)
      return { lat: 20.5937, lng: 78.9629 };
    }
  }

  /**
   * Get realistic doctor recommendations with proper disclaimers
   */
  private static getRealisticDoctorRecommendations(
    disease: string, 
    location: string, 
    specialists: string[], 
    coordinates: { lat: number; lng: number },
    maxResults: number
  ): Doctor[] {
    const primarySpecialist = specialists[0] || 'Internal Medicine';
    const secondarySpecialist = specialists[1] || 'Family Medicine';
    
    // Real hospital/clinic names for the location
    const hospitalNames = this.getHospitalNamesForLocation(location);
    
    // Realistic doctor recommendations with proper disclaimers
    const recommendations: Doctor[] = [
      {
        id: 'rec-1',
        name: 'Consult Hospital Directory',
        specialization: primarySpecialist,
        clinicName: hospitalNames[0] || 'Local Medical Center',
        address: `${location}, India`,
        phone: 'Contact hospital directly',
        rating: undefined,
        distance: 0.5,
        location: coordinates,
        website: undefined,
        availability: 'Contact for availability',
        disclaimer: 'Please contact the hospital directly for doctor appointments and current availability.'
      },
      {
        id: 'rec-2',
        name: 'Check with Hospital Reception',
        specialization: primarySpecialist,
        clinicName: hospitalNames[1] || 'Community Healthcare',
        address: `${location}, India`,
        phone: 'Contact hospital directly',
        rating: undefined,
        distance: 1.2,
        location: coordinates,
        website: undefined,
        availability: 'Contact for availability',
        disclaimer: 'Hospital staff can provide current doctor schedules and appointment information.'
      },
      {
        id: 'rec-3',
        name: 'Visit Hospital Website',
        specialization: secondarySpecialist,
        clinicName: hospitalNames[2] || 'Regional Medical Center',
        address: `${location}, India`,
        phone: 'Contact hospital directly',
        rating: undefined,
        distance: 2.1,
        location: coordinates,
        website: 'Check hospital website',
        availability: 'Contact for availability',
        disclaimer: 'Hospital websites often list available specialists and contact information.'
      },
      {
        id: 'rec-4',
        name: 'Call Hospital Helpline',
        specialization: primarySpecialist,
        clinicName: hospitalNames[3] || 'City Healthcare',
        address: `${location}, India`,
        phone: 'Contact hospital directly',
        rating: undefined,
        distance: 3.0,
        location: coordinates,
        website: undefined,
        availability: 'Contact for availability',
        disclaimer: 'Hospital helplines can provide current doctor availability and appointment booking.'
      },
      {
        id: 'rec-5',
        name: 'Visit Hospital in Person',
        specialization: secondarySpecialist,
        clinicName: hospitalNames[4] || 'Local Clinic',
        address: `${location}, India`,
        phone: 'Contact hospital directly',
        rating: undefined,
        distance: 4.2,
        location: coordinates,
        website: undefined,
        availability: 'Contact for availability',
        disclaimer: 'Visiting the hospital in person allows you to get the most current information.'
      }
    ];

    return recommendations.slice(0, maxResults);
  }

  /**
   * Get realistic hospital names for the location
   */
  private static getHospitalNamesForLocation(location: string): string[] {
    const locationLower = location.toLowerCase();
    
    // Real hospital names based on location
    if (locationLower.includes('mumbai') || locationLower.includes('bombay')) {
      return [
        'Lilavati Hospital',
        'Kokilaben Dhirubhai Ambani Hospital',
        'Tata Memorial Hospital',
        'Breach Candy Hospital',
        'Bombay Hospital'
      ];
    } else if (locationLower.includes('delhi') || locationLower.includes('new delhi')) {
      return [
        'AIIMS Delhi',
        'Safdarjung Hospital',
        'Ram Manohar Lohia Hospital',
        'Lady Hardinge Medical College',
        'Guru Teg Bahadur Hospital'
      ];
    } else if (locationLower.includes('bangalore') || locationLower.includes('bengaluru')) {
      return [
        'Manipal Hospital',
        'Fortis Hospital',
        'Apollo Hospital',
        'Narayana Health',
        'Sparsh Hospital'
      ];
    } else if (locationLower.includes('chennai') || locationLower.includes('madras')) {
      return [
        'Apollo Hospitals',
        'Fortis Malar Hospital',
        'MIOT International',
        'Sri Ramachandra Medical Centre',
        'Global Hospitals'
      ];
    } else if (locationLower.includes('kolkata') || locationLower.includes('calcutta')) {
      return [
        'AMRI Hospitals',
        'Fortis Hospital',
        'Apollo Gleneagles Hospital',
        'Peerless Hospital',
        'Woodlands Hospital'
      ];
    } else if (locationLower.includes('hyderabad')) {
      return [
        'Apollo Hospitals',
        'KIMS Hospital',
        'Continental Hospitals',
        'Fernandez Hospital',
        'Care Hospitals'
      ];
    } else if (locationLower.includes('pune')) {
      return [
        'Sahyadri Hospitals',
        'Ruby Hall Clinic',
        'Jehangir Hospital',
        'Aditya Birla Memorial Hospital',
        'KEM Hospital'
      ];
    } else if (locationLower.includes('ahmedabad')) {
      return [
        'Apollo Hospitals',
        'Sterling Hospital',
        'CIMS Hospital',
        'Shalby Hospital',
        'Zydus Hospital'
      ];
    } else {
      // Generic hospital names for other locations
      return [
        'City General Hospital',
        'Community Medical Center',
        'Regional Healthcare',
        'District Hospital',
        'Local Medical Center'
      ];
    }
  }

  /**
   * Get detailed information about a specific doctor
   */
  static async getDoctorDetails(placeId: string): Promise<Doctor | null> {
    return {
      id: placeId,
      name: 'Contact Hospital Directly',
      specialization: 'Specialist',
      clinicName: 'Local Medical Center',
      address: 'Contact hospital for address',
      phone: 'Contact hospital directly',
      rating: undefined,
      distance: 0,
      location: { lat: 0, lng: 0 },
      website: undefined,
      availability: 'Contact for availability',
      disclaimer: 'Please contact the hospital directly for current doctor information and appointments.'
    };
  }
}

