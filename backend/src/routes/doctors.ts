import express from 'express';
import { RealisticDoctorAPI, DoctorSearchParams } from '../services/realisticDoctorAPI';

const router = express.Router();

/**
 * GET /api/doctors/recommendations
 * Get doctor recommendations based on disease and location
 */
router.get('/recommendations', async (req, res) => {
  try {
    const { disease, location, radius, maxResults } = req.query;
    
    if (!disease || !location) {
      return res.status(400).json({
        success: false,
        error: 'Disease and location are required parameters'
      });
    }

    const searchParams: DoctorSearchParams = {
      disease: disease as string,
      location: location as string,
      radius: radius ? parseInt(radius as string) : 5000,
      maxResults: maxResults ? parseInt(maxResults as string) : 10
    };

    const doctors = await RealisticDoctorAPI.getSpecialistDoctors(searchParams);
    
    res.json({
      success: true,
      data: {
        doctors,
        searchParams,
        totalResults: doctors.length
      }
    });
  } catch (error) {
    console.error('Error getting doctor recommendations:', error);
    
          // Fallback to mock data if API fails
      try {
        const { disease, location } = req.query;
        const mockDoctors = RealisticDoctorAPI.getRealisticDoctorRecommendations(
          disease as string, 
          location as string,
          [],
          { lat: 20.5937, lng: 78.9629 },
          5
        );
      
      res.json({
        success: true,
        data: {
          doctors: mockDoctors,
          searchParams: req.query,
          totalResults: mockDoctors.length,
          note: 'Using mock data due to API unavailability'
        }
      });
    } catch (fallbackError) {
      res.status(500).json({
        success: false,
        error: 'Failed to get doctor recommendations',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
});

/**
 * GET /api/doctors/:placeId
 * Get detailed information about a specific doctor
 */
router.get('/:placeId', async (req, res) => {
  try {
    const { placeId } = req.params;
    
    if (!placeId) {
      return res.status(400).json({
        success: false,
        error: 'Place ID is required'
      });
    }

    const doctor = await RealisticDoctorAPI.getDoctorDetails(placeId);
    
    if (!doctor) {
      return res.status(404).json({
        success: false,
        error: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      data: doctor
    });
  } catch (error) {
    console.error('Error getting doctor details:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get doctor details',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * POST /api/doctors/search
 * Search for doctors with advanced filters
 */
router.post('/search', async (req, res) => {
  try {
    const { disease, location, radius, maxResults, filters } = req.body;
    
    if (!disease || !location) {
      return res.status(400).json({
        success: false,
        error: 'Disease and location are required parameters'
      });
    }

    const searchParams: DoctorSearchParams = {
      disease,
      location,
      radius: radius || 5000,
      maxResults: maxResults || 10
    };

    let doctors = await FreeDoctorAPI.getSpecialistDoctors(searchParams);
    
    // Apply additional filters if provided
    if (filters) {
      if (filters.minRating) {
        doctors = doctors.filter(doctor => (doctor.rating || 0) >= filters.minRating);
      }
      
      if (filters.maxDistance) {
        doctors = doctors.filter(doctor => (doctor.distance || 0) <= filters.maxDistance);
      }
      
      if (filters.specialization) {
        doctors = doctors.filter(doctor => 
          doctor.specialization.toLowerCase().includes(filters.specialization.toLowerCase())
        );
      }
      
      if (filters.availability === 'open') {
        doctors = doctors.filter(doctor => doctor.availability === 'Open Now');
      }
    }

    res.json({
      success: true,
      data: {
        doctors,
        searchParams,
        filters,
        totalResults: doctors.length
      }
    });
  } catch (error) {
    console.error('Error searching doctors:', error);
    
    // Fallback to mock data
    try {
      const { disease, location } = req.body;
      const mockDoctors = RealisticDoctorAPI.getRealisticDoctorRecommendations(disease, location, [], { lat: 20.5937, lng: 78.9629 }, 5);
      
      res.json({
        success: true,
        data: {
          doctors: mockDoctors,
          searchParams: req.body,
          totalResults: mockDoctors.length,
          note: 'Using mock data due to API unavailability'
        }
      });
    } catch (fallbackError) {
      res.status(500).json({
        success: false,
        error: 'Failed to search doctors',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
});

/**
 * GET /api/doctors/specialists/:disease
 * Get available specialists for a specific disease
 */
router.get('/specialists/:disease', (req, res) => {
  try {
    const { disease } = req.params;
    
    if (!disease) {
      return res.status(400).json({
        success: false,
        error: 'Disease parameter is required'
      });
    }

    // This would normally come from the service, but for now we'll return a static mapping
    const specialistMapping = {
      'heart disease': ['Cardiologist', 'Cardiac Surgeon'],
      'diabetes': ['Endocrinologist', 'Diabetologist'],
      'asthma': ['Pulmonologist', 'Allergist'],
      'headache': ['Neurologist', 'Headache Specialist'],
      'skin rash': ['Dermatologist'],
      'joint pain': ['Orthopedist', 'Rheumatologist'],
      'anxiety': ['Psychiatrist', 'Psychologist'],
      'pregnancy': ['Obstetrician', 'Gynecologist']
    };

    const specialists = specialistMapping[disease.toLowerCase()] || ['Internal Medicine', 'Family Medicine'];

    res.json({
      success: true,
      data: {
        disease,
        specialists,
        description: `For ${disease}, you should consult with: ${specialists.join(' or ')}`
      }
    });
  } catch (error) {
    console.error('Error getting specialists:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get specialists',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
