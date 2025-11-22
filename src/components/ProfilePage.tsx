import {
  User,
  MapPin,
  Mail,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Award,
  Target,
  Sprout,
  Users,
  TrendingUp,
  Calendar,
  ChevronRight,
  Settings
} from 'lucide-react';

const userStats = [
  { label: 'Reports', value: 12, icon: Target, color: 'bg-blue-500' },
  { label: 'Trees Planted', value: 3, icon: Sprout, color: 'bg-green-500' },
  { label: 'Events', value: 5, icon: Users, color: 'bg-purple-500' },
  { label: 'Impact Score', value: 847, icon: TrendingUp, color: 'bg-orange-500' },
];

const badges = [
  { name: 'Early Adopter', icon: '🌟', earned: true },
  { name: 'Tree Planter', icon: '🌳', earned: true },
  { name: 'Community Hero', icon: '🦸', earned: true },
  { name: 'Air Guardian', icon: '💨', earned: false },
  { name: 'Reporter', icon: '📍', earned: true },
  { name: 'Ambassador', icon: '🎖️', earned: false },
];

const recentActivity = [
  { action: 'Reported dust issue', location: 'Main Street', date: '2 days ago' },
  { action: 'Joined tree planting event', location: 'Central Park', date: '1 week ago' },
  { action: 'Shared air quality data', location: 'Downtown', date: '2 weeks ago' },
];

export function ProfilePage() {
  return (
    <div className="space-y-4">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl p-5 text-white">
        <div className="flex items-start gap-4 mb-4">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-white text-xl mb-1">Sarah Johnson</h2>
            <div className="flex items-center gap-1.5 text-white/90 text-sm mb-1">
              <MapPin className="w-4 h-4" />
              <span>Downtown District</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/90 text-sm">
              <Calendar className="w-4 h-4" />
              <span>Member since Jan 2025</span>
            </div>
          </div>
          <button className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
            <Settings className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {userStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-4 border border-gray-200">
              <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center mb-2`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl mb-0.5">{stat.value}</div>
              <div className="text-gray-600 text-xs">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Badges */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg">Badges</h3>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {badges.map((badge, index) => (
            <div
              key={index}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-lg ${
                badge.earned
                  ? 'bg-gradient-to-br from-blue-50 to-green-50 border border-blue-200'
                  : 'bg-gray-50 opacity-40'
              }`}
            >
              <div className="text-2xl">{badge.icon}</div>
              <span className="text-xs text-center text-gray-700 leading-tight">{badge.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <h3 className="text-lg mb-3">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
              <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
                <Target className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm mb-0.5">{activity.action}</p>
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <MapPin className="w-3 h-3" />
                  <span>{activity.location}</span>
                  <span>•</span>
                  <span>{activity.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <h3 className="text-lg px-4 pt-4 pb-3">Account Settings</h3>
        <div className="divide-y divide-gray-100">
          <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-600" />
              <span>Edit Profile</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-600" />
              <span>Notifications</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-600" />
              <span>Location Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-gray-600" />
              <span>Privacy & Security</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Support */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <h3 className="text-lg px-4 pt-4 pb-3">Support</h3>
        <div className="divide-y divide-gray-100">
          <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-gray-600" />
              <span>Help Center</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-600" />
              <span>Contact Support</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Logout */}
      <button className="w-full bg-white rounded-xl p-4 border border-gray-200 flex items-center justify-center gap-2 text-red-600 hover:bg-red-50 transition-colors">
        <LogOut className="w-5 h-5" />
        <span>Log Out</span>
      </button>

      {/* Version */}
      <div className="text-center text-xs text-gray-500 pb-2">
        AirCare v1.0.0
      </div>
    </div>
  );
}