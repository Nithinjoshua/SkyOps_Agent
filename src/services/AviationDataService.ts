import type { Flight, Passenger, Gate, Resource, BaggageItem, POI } from '../types';

export class AviationDataService {
  private static apiStatus = {
    aviationStack: 'Connected (Simulated)',
    openSkyNetwork: 'Active (ADS-B Transponder Stream)',
    openWeatherMap: 'Synced (18mm/h precipitation feed)',
    ourAirports: 'Database Loaded'
  };

  static getApiStatus() {
    return this.apiStatus;
  }

  /**
   * Generates a unique Incident ID string like INC-2026-000458
   */
  static generateIncidentId(): string {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    return `INC-2026-${randomNum}`;
  }

  /**
   * Real-time weather data provider simulation
   */
  static fetchLiveAirportWeather() {
    return {
      temperature: '24°C',
      condition: 'Heavy Rain & Low Visibility',
      windSpeed: '18 kt SSW',
      visibility: '1.2 km',
      precipitationRate: '12 mm/h',
      radarStatus: 'Adverse Cell Active over Terminal 3'
    };
  }
}
