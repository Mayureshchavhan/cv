import { useState } from 'react';
import { AirQualityDashboard } from './components/AirQualityDashboard';
import { CommunityReports } from './components/CommunityReports';
import { ActionCenter } from './components/ActionCenter';
import { ProfilePage } from './components/ProfilePage';
import { RewardsPage } from './components/RewardsPage';
import { Wind, Users, Heart, User, Gift } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'monitor' | 'community' | 'action' | 'rewards' | 'profile'>('monitor');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 pb-24">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 pt-3 pb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-green-500 p-2 rounded-xl">
              <Wind className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl">AirCare</h1>
              <p className="text-gray-600 text-xs">Track dust, unite community</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        {activeTab === 'monitor' && <AirQualityDashboard />}
        {activeTab === 'community' && <CommunityReports />}
        {activeTab === 'action' && <ActionCenter />}
        {activeTab === 'rewards' && <RewardsPage />}
        {activeTab === 'profile' && <ProfilePage />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-1 py-2 safe-area-bottom z-50">
        <div className="flex justify-around items-center">
          <button
            onClick={() => setActiveTab('monitor')}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-all ${
              activeTab === 'monitor'
                ? 'text-blue-500'
                : 'text-gray-500'
            }`}
          >
            <Wind className="w-5 h-5" />
            <span className="text-[10px]">Monitor</span>
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-all ${
              activeTab === 'community'
                ? 'text-blue-500'
                : 'text-gray-500'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px]">Community</span>
          </button>
          <button
            onClick={() => setActiveTab('action')}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-all ${
              activeTab === 'action'
                ? 'text-blue-500'
                : 'text-gray-500'
            }`}
          >
            <Heart className="w-5 h-5" />
            <span className="text-[10px]">Action</span>
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-all ${
              activeTab === 'rewards'
                ? 'text-blue-500'
                : 'text-gray-500'
            }`}
          >
            <Gift className="w-5 h-5" />
            <span className="text-[10px]">Rewards</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-all ${
              activeTab === 'profile'
                ? 'text-blue-500'
                : 'text-gray-500'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}