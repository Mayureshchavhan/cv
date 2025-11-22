import { AlertTriangle, TrendingDown, TrendingUp, MapPin } from 'lucide-react';
import { AQIChart } from './AQIChart';
import { PollutantBreakdown } from './PollutantBreakdown';

const currentAQI = 78;
const aqiLevel = getAQILevel(currentAQI);

function getAQILevel(aqi: number) {
  if (aqi <= 50) return { label: 'Good', color: 'bg-green-500', textColor: 'text-green-700', bgLight: 'bg-green-50' };
  if (aqi <= 100) return { label: 'Moderate', color: 'bg-yellow-500', textColor: 'text-yellow-700', bgLight: 'bg-yellow-50' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: 'bg-orange-500', textColor: 'text-orange-700', bgLight: 'bg-orange-50' };
  if (aqi <= 200) return { label: 'Unhealthy', color: 'bg-red-500', textColor: 'text-red-700', bgLight: 'bg-red-50' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: 'bg-purple-500', textColor: 'text-purple-700', bgLight: 'bg-purple-50' };
  return { label: 'Hazardous', color: 'bg-red-900', textColor: 'text-red-900', bgLight: 'bg-red-50' };
}

export function AirQualityDashboard() {
  return (
    <div className="space-y-4">
      {/* Current AQI Card */}
      <div className={`${aqiLevel.bgLight} border-2 border-${aqiLevel.color.replace('bg-', '')} rounded-2xl p-5`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-600">Downtown Area</span>
          </div>
          <div className={`${aqiLevel.color} text-white px-3 py-1 rounded-lg text-xs`}>
            {aqiLevel.label}
          </div>
        </div>

        <h2 className="text-lg mb-3">Current Air Quality</h2>

        <div className="flex items-end gap-3 mb-4">
          <div className="text-5xl">{currentAQI}</div>
          <div className="flex items-center gap-1 text-red-500 mb-2 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+12</span>
          </div>
        </div>

        <div className={`${aqiLevel.bgLight} border border-gray-200 rounded-lg p-3 flex items-start gap-2`}>
          <AlertTriangle className={`w-4 h-4 ${aqiLevel.textColor} flex-shrink-0 mt-0.5`} />
          <p className={`${aqiLevel.textColor} text-sm`}>
            {currentAQI <= 50 && 'Air quality is satisfactory. Enjoy outdoor activities!'}
            {currentAQI > 50 && currentAQI <= 100 && 'Air quality is acceptable. Sensitive individuals should limit prolonged outdoor activities.'}
            {currentAQI > 100 && currentAQI <= 150 && 'Sensitive groups should reduce prolonged outdoor exertion.'}
            {currentAQI > 150 && 'Consider limiting outdoor activities, especially for sensitive groups.'}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="space-y-3">
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-gray-600 text-sm mb-1">PM2.5 Concentration</div>
          <div className="text-2xl mb-1">23.4 µg/m³</div>
          <div className="flex items-center gap-1 text-orange-500 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>Above safe levels</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-gray-600 text-sm mb-1">Air Quality Trend</div>
          <div className="text-2xl mb-1">Declining</div>
          <div className="flex items-center gap-1 text-red-500 text-sm">
            <TrendingDown className="w-4 h-4" />
            <span>Worse than last week</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="text-gray-600 text-sm mb-1">Community Reports</div>
          <div className="text-2xl mb-1">47 Today</div>
          <div className="flex items-center gap-1 text-green-500 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>Active monitoring</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="space-y-4">
        <AQIChart />
        <PollutantBreakdown />
      </div>
    </div>
  );
}