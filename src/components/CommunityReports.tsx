import { useState } from 'react';
import { MapPin, Clock, ThumbsUp, MessageCircle, Plus, AlertCircle, Factory, Car, Construction } from 'lucide-react';
import { ReportModal } from './ReportModal';

const reports = [
  {
    id: 1,
    type: 'dust',
    location: 'Main Street & 5th Ave',
    description: 'Heavy dust from construction site affecting nearby homes',
    time: '2 hours ago',
    upvotes: 24,
    comments: 8,
    status: 'verified',
    icon: Construction,
  },
  {
    id: 2,
    type: 'industrial',
    location: 'Industrial Park, Zone 3',
    description: 'Visible emissions from factory smokestack',
    time: '5 hours ago',
    upvotes: 18,
    comments: 5,
    status: 'investigating',
    icon: Factory,
  },
  {
    id: 3,
    type: 'traffic',
    location: 'Highway 101 Junction',
    description: 'Heavy traffic congestion causing poor air quality',
    time: '1 day ago',
    upvotes: 42,
    comments: 15,
    status: 'verified',
    icon: Car,
  },
  {
    id: 4,
    type: 'dust',
    location: 'Park Avenue',
    description: 'Dust storm from nearby demolition work',
    time: '1 day ago',
    upvotes: 31,
    comments: 12,
    status: 'resolved',
    icon: Construction,
  },
];

export function CommunityReports() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg mb-1">Community Reports</h2>
          <p className="text-gray-600 text-sm">Track air quality issues</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-500 text-white p-2.5 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors flex-shrink-0"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-xl p-3 border border-gray-200">
          <div className="text-gray-600 text-xs mb-0.5">Total Reports</div>
          <div className="text-xl">234</div>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-200">
          <div className="text-gray-600 text-xs mb-0.5">Verified</div>
          <div className="text-xl text-green-600">187</div>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-200">
          <div className="text-gray-600 text-xs mb-0.5">Investigating</div>
          <div className="text-xl text-yellow-600">29</div>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-200">
          <div className="text-gray-600 text-xs mb-0.5">Resolved</div>
          <div className="text-xl text-blue-600">18</div>
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-3">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <div key={report.id} className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex gap-3 mb-3">
                <div className="bg-blue-100 p-2 rounded-lg h-fit flex-shrink-0">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-700 text-sm truncate">{report.location}</span>
                    </div>
                    <div className={`px-2 py-0.5 rounded-full text-xs flex-shrink-0 ${
                      report.status === 'verified' ? 'bg-green-100 text-green-700' :
                      report.status === 'investigating' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {report.status}
                    </div>
                  </div>

                  <p className="text-sm mb-3 line-clamp-2">{report.description}</p>

                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {report.time}
                    </div>
                    <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      {report.upvotes}
                    </button>
                    <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {report.comments}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && <ReportModal onClose={() => setShowModal(false)} />}
    </div>
  );
}