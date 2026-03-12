export interface CrashDataPoint {
  id: string;
  year: number;
  location: string;
  severity: 'Fatal' | 'Severe' | 'Minor';
  weather: 'Clear' | 'Rain' | 'Snow' | 'Fog';
  incidents: number;
}

// Generate some realistic looking mock data for the interactive playground
function generateMockData(): CrashDataPoint[] {
  const years = [2021, 2022, 2023];
  const locations = ['North Zone', 'South District', 'Downtown', 'West Highway', 'East Suburbs'];
  const weatherConditions = ['Clear', 'Rain', 'Snow', 'Fog'] as const;
  
  const data: CrashDataPoint[] = [];

  years.forEach(year => {
    locations.forEach(location => {
      weatherConditions.forEach(weather => {
        // Base incidents based on location
        let baseIncidents = 0;
        if (location === 'Downtown') baseIncidents = 50;
        else if (location === 'West Highway') baseIncidents = 80;
        else baseIncidents = 30;

        // Multipliers based on weather
        let weatherMultiplier = 1;
        if (weather === 'Rain') weatherMultiplier = 1.5;
        if (weather === 'Snow') weatherMultiplier = 2.2;
        if (weather === 'Fog') weatherMultiplier = 1.8;

        // Generate data points for each severity
        ['Minor', 'Severe', 'Fatal'].forEach(severity => {
          let severityFactor = 1;
          if (severity === 'Severe') severityFactor = 0.3;
          if (severity === 'Fatal') severityFactor = 0.05;

          // Add some randomness
          const randomFactor = 0.8 + Math.random() * 0.4;
          
          const incidents = Math.max(1, Math.round(baseIncidents * weatherMultiplier * severityFactor * randomFactor));

          data.push({
            id: `${year}-${location}-${weather}-${severity}-${Math.random().toString(36).substr(2, 5)}`,
            year,
            location,
            severity: severity as 'Fatal' | 'Severe' | 'Minor',
            weather,
            incidents
          });
        });
      });
    });
  });

  return data;
}

export const crashDataset = generateMockData();
