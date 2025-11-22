import { useState } from 'react';
import {
  Gift,
  Zap,
  Car,
  Fuel,
  Sparkles,
  ParkingCircle,
  Droplet,
  Battery,
  TrendingUp,
  CheckCircle2,
  Clock,
  Target,
  Sprout,
  Users as UsersIcon,
  FileText
} from 'lucide-react';

const rewards = [
  {
    id: 1,
    name: '$5 Fuel Voucher',
    points: 100,
    icon: Fuel,
    color: 'bg-orange-500',
    stock: 'Available',
    description: 'Redeem at participating gas stations'
  },
  {
    id: 2,
    name: '$10 Car Wash',
    points: 150,
    icon: Droplet,
    color: 'bg-blue-500',
    stock: 'Available',
    description: 'Valid at partner car wash locations'
  },
  {
    id: 3,
    name: '2 Hours Free Parking',
    points: 80,
    icon: ParkingCircle,
    color: 'bg-purple-500',
    stock: 'Available',
    description: 'Use at city parking facilities'
  },
  {
    id: 4,
    name: '$15 Fuel Voucher',
    points: 250,
    icon: Fuel,
    color: 'bg-orange-600',
    stock: 'Available',
    description: 'Redeem at participating gas stations'
  },
  {
    id: 5,
    name: 'EV Charging Credit',
    points: 200,
    icon: Battery,
    color: 'bg-green-500',
    stock: 'Available',
    description: '$10 credit for EV charging stations'
  },
  {
    id: 6,
    name: 'Oil Change Discount',
    points: 300,
    icon: Car,
    color: 'bg-red-500',
    stock: 'Limited',
    description: '50% off at partner service centers'
  },
  {
    id: 7,
    name: 'Toll Pass Credits',
    points: 120,
    icon: Zap,
    color: 'bg-yellow-500',
    stock: 'Available',
    description: '$8 credit for toll roads'
  },
  {
    id: 8,
    name: 'Premium Car Wash',
    points: 280,
    icon: Sparkles,
    color: 'bg-cyan-500',
    stock: 'Available',
    description: 'Full service wash & interior cleaning'
  },
];

const earnMethods = [
  { action: 'Submit verified report', points: 50, icon: FileText },
  { action: 'Attend community event', points: 100, icon: UsersIcon },
  { action: 'Plant a tree', points: 75, icon: Sprout },
  { action: 'Share air quality data', points: 30, icon: Target },
];

const recentRedemptions = [
  { reward: '$5 Fuel Voucher', date: '3 days ago', status: 'Used' },
  { reward: '2 Hours Free Parking', date: '1 week ago', status: 'Used' },
  { reward: '$10 Car Wash', date: '2 weeks ago', status: 'Expired' },
];

export function RewardsPage() {
  const [selectedReward, setSelectedReward] = useState<number | null>(null);
  const currentPoints = 420;

  const handleRedeem = (reward: typeof rewards[0]) => {
    if (currentPoints >= reward.points) {
      alert(`Successfully redeemed ${reward.name}! Check your email for the voucher code.`);
      setSelectedReward(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Points Balance */}
      <div className="bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl p-5 text-white">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-white/90 text-sm">Your Points</div>
              <div className="text-3xl">{currentPoints}</div>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
            <div className="text-xs text-white/90 mb-0.5">Next Reward</div>
            <div className="text-sm">30 points</div>
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <div className="flex items-center justify-between text-sm mb-1.5">
            <span>Progress to $15 Fuel Voucher</span>
            <span>420/250 ✓</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div className="bg-white h-2 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>

      {/* How to Earn */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg">How to Earn Points</h3>
        </div>
        <div className="space-y-2">
          {earnMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div key={index} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2.5">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm">{method.action}</span>
                </div>
                <div className="text-blue-600">+{method.points}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Available Rewards */}
      <div>
        <h3 className="text-lg mb-3">Available Rewards</h3>
        <div className="grid grid-cols-2 gap-3">
          {rewards.map((reward) => {
            const Icon = reward.icon;
            const canRedeem = currentPoints >= reward.points;

            return (
              <div
                key={reward.id}
                className={`bg-white rounded-xl p-3 border-2 transition-all ${
                  canRedeem
                    ? 'border-blue-200 hover:border-blue-400 hover:shadow-md cursor-pointer'
                    : 'border-gray-200 opacity-60'
                }`}
                onClick={() => canRedeem && setSelectedReward(reward.id)}
              >
                <div className={`${reward.color} w-10 h-10 rounded-lg flex items-center justify-center mb-2`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>

                <h4 className="text-sm mb-1 line-clamp-2 leading-tight">{reward.name}</h4>
                <p className="text-xs text-gray-600 mb-2 line-clamp-2">{reward.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5 text-orange-500" />
                    <span className="text-sm">{reward.points}</span>
                  </div>
                  {canRedeem ? (
                    <span className="text-xs text-green-600">✓ Can redeem</span>
                  ) : (
                    <span className="text-xs text-gray-500">Need {reward.points - currentPoints}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Redemptions */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <h3 className="text-lg mb-3">Recent Redemptions</h3>
        <div className="space-y-2.5">
          {recentRedemptions.map((redemption, index) => (
            <div key={index} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2.5">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Gift className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <div className="text-sm">{redemption.reward}</div>
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <Clock className="w-3 h-3" />
                    {redemption.date}
                  </div>
                </div>
              </div>
              <div className={`text-xs px-2 py-1 rounded-full ${
                redemption.status === 'Used'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {redemption.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Redeem Modal */}
      {selectedReward && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50" onClick={() => setSelectedReward(null)}>
          <div className="bg-white rounded-t-3xl w-full max-h-[70vh] overflow-y-auto animate-slide-up" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const reward = rewards.find(r => r.id === selectedReward)!;
              const Icon = reward.icon;

              return (
                <>
                  <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4">
                    <h3 className="text-lg">Redeem Reward</h3>
                  </div>

                  <div className="p-4 space-y-4">
                    <div className="flex flex-col items-center text-center">
                      <div className={`${reward.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-3`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl mb-2">{reward.name}</h3>
                      <p className="text-gray-600 text-sm mb-4">{reward.description}</p>

                      <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 w-full mb-4">
                        <div className="flex items-center justify-center gap-2 mb-1">
                          <Gift className="w-5 h-5 text-orange-600" />
                          <span className="text-2xl text-orange-600">{reward.points} Points</span>
                        </div>
                        <p className="text-xs text-gray-600 text-center">
                          You have {currentPoints} points
                        </p>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 w-full">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-blue-700">
                            You'll receive a voucher code via email within 5 minutes. Show this code at participating locations to redeem.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2 pb-4">
                      <button
                        onClick={() => setSelectedReward(null)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleRedeem(reward)}
                        className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
                      >
                        Redeem Now
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}