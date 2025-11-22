import {
  Sprout,
  Users,
  Share2,
  BookOpen,
  Target,
  CheckCircle2,
  TrendingUp,
  Award
} from 'lucide-react';

const actions = [
  {
    id: 1,
    title: 'Plant a Tree',
    description: 'Join our community tree planting initiative. Every tree helps clean the air.',
    impact: 'Absorbs ~48 lbs of CO₂ per year',
    participants: 234,
    icon: Sprout,
    color: 'bg-green-500',
  },
  {
    id: 2,
    title: 'Share Your Data',
    description: 'Install a low-cost air quality sensor and contribute to our monitoring network.',
    impact: 'Helps map pollution hotspots',
    participants: 89,
    icon: Share2,
    color: 'bg-blue-500',
  },
  {
    id: 3,
    title: 'Join a Clean-Up Event',
    description: 'Participate in neighborhood clean-ups to reduce dust and particulates.',
    impact: 'Reduces local dust by ~30%',
    participants: 156,
    icon: Users,
    color: 'bg-purple-500',
  },
  {
    id: 4,
    title: 'Learn & Advocate',
    description: 'Access resources to understand air quality and advocate for policy changes.',
    impact: 'Empowers community action',
    participants: 412,
    icon: BookOpen,
    color: 'bg-orange-500',
  },
];

const achievements = [
  { label: 'Reports Submitted', value: 12, icon: Target },
  { label: 'Trees Planted', value: 3, icon: Sprout },
  { label: 'Events Attended', value: 5, icon: Users },
];

export function ActionCenter() {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-lg mb-1">Take Action</h2>
        <p className="text-gray-600 text-sm">Small actions create big change</p>
      </div>

      {/* Your Impact */}
      <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl p-4 text-white">
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-5 h-5" />
          <h3 className="text-white text-lg">Your Impact</h3>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <Icon className="w-4 h-4 mb-1.5" />
                <div className="text-2xl mb-0.5">{achievement.value}</div>
                <span className="text-xs leading-tight">{achievement.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Community Goals */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <h3 className="text-lg mb-3">Community Goals</h3>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1.5 text-sm">
              <span className="text-gray-700">Reduce PM2.5 by 20%</span>
              <span className="text-gray-600">68%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '68%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5 text-sm">
              <span className="text-gray-700">Plant 500 trees</span>
              <span className="text-gray-600">342/500</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '68.4%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5 text-sm">
              <span className="text-gray-700">100 active monitors</span>
              <span className="text-gray-600">89/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-yellow-500 h-2.5 rounded-full" style={{ width: '89%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Cards */}
      <div className="space-y-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <div key={action.id} className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-start gap-3 mb-3">
                <div className={`${action.color} p-2.5 rounded-lg flex-shrink-0`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base mb-1">{action.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{action.description}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-2.5 mb-3">
                <div className="flex items-center gap-2 text-xs">
                  <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                  <span className="text-gray-700">Impact: {action.impact}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <Users className="w-3.5 h-3.5" />
                  <span>{action.participants} participants</span>
                </div>
                <button className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                  Join
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-4 border border-gray-200">
        <h3 className="text-lg mb-3">Daily Actions</h3>
        <div className="space-y-2">
          {[
            'Use public transportation or carpool',
            'Avoid outdoor burning',
            'Support clean energy initiatives',
            'Keep indoor plants to purify air',
            'Report pollution sources',
            'Educate others about air quality',
          ].map((tip, index) => (
            <div key={index} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700 text-sm">{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}