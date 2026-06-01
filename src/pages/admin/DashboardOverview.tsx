import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db, getRecentActivityLogs } from '../../lib/firebase';
import LucideIcon from '../../components/LucideIcon';

interface StatBlock {
  title: string;
  count: number;
  icon: string;
  color: string;
}

export default function DashboardOverview() {
  const [stats, setStats] = useState<StatBlock[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStatsAndLogs() {
      try {
        setLoading(true);

        // Fetch counts from all requested collections in parallel
        const [
          servicesSnap,
          packagesSnap,
          instructorsSnap,
          propertiesSnap,
          neighborhoodsSnap,
          recentLogs
        ] = await Promise.all([
          getDocs(collection(db, 'drivingServices')),
          getDocs(collection(db, 'drivingPackages')),
          getDocs(collection(db, 'drivingInstructors')),
          getDocs(collection(db, 'properties')),
          getDocs(collection(db, 'neighborhoods')),
          getRecentActivityLogs()
        ]);

        const statList: StatBlock[] = [
          {
            title: "Driving School Services",
            count: servicesSnap.size,
            icon: "Car",
            color: "bg-teal-50 text-teal-600 border-teal-100"
          },
          {
            title: "Packages Available",
            count: packagesSnap.size,
            icon: "Award",
            color: "bg-orange-50 text-orange-600 border-orange-100"
          },
          {
            title: "Academy Instructors",
            count: instructorsSnap.size,
            icon: "Users",
            color: "bg-blue-50 text-blue-600 border-blue-100"
          },
          {
            title: "Real Estate Properties",
            count: propertiesSnap.size,
            icon: "Home",
            color: "bg-yellow-50 text-yellow-600 border-yellow-105 border-yellow-100"
          },
          {
            title: "Neighborhood Guides",
            count: neighborhoodsSnap.size,
            icon: "MapPin",
            color: "bg-purple-50 text-purple-600 border-purple-100"
          }
        ];

        setStats(statList);
        setLogs(recentLogs);
      } catch (err) {
        console.error("Failed loading stats:", err);
      } finally {
        setLoading(false);
      }
    }
    loadStatsAndLogs();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 rounded w-1/4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5].map((idx) => (
            <div key={idx} className="h-28 bg-slate-200 rounded-3xl" />
          ))}
        </div>
        <div className="h-64 bg-slate-200 rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans">
      
      {/* Page Header */}
      <div>
        <h1 className="font-display font-black text-2xl text-slate-800 tracking-tight">
          Admin Dashboard Overview
        </h1>
        <p className="text-xs text-slate-500 mt-1 font-light">
          Monitor counts and operational changes across J&S Business Group divisions.
        </p>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((stat) => (
          <div 
            key={stat.title} 
            className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 tracking-wide">{stat.title}</span>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${stat.color}`}>
                <LucideIcon name={stat.icon} size={15} />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-3xl font-black text-slate-800 leading-none">{stat.count}</span>
              <p className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-wider">Dynamic Entries</p>
            </div>
          </div>
        ))}
      </div>

      {/* Grid: Secondary overview details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Recent Activity Logs */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
              <LucideIcon name="Clock" size={15} />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm text-slate-800">
                Recent Admin Activity Log
              </h2>
              <p className="text-[10px] text-slate-400">Chronological history of recent Firestore edits made by this console</p>
            </div>
          </div>

          {logs.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
              No recent modifications logged yet. Edits made in managers will compile here.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {logs.map((log) => {
                const date = log.timestamp 
                  ? new Date(log.timestamp.seconds * 1000).toLocaleString() 
                  : 'Just now';
                return (
                  <div key={log.id} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black">
                          {log.actionType}
                        </span>
                        <span className="font-semibold text-slate-800 font-display">
                          {log.collectionName}
                        </span>
                      </div>
                      <p className="text-slate-500 font-light">{log.detail}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[10px] font-mono text-slate-450 text-slate-400">{date}</p>
                      <p className="text-[9px] text-slate-500 font-mono mt-0.5">{log.adminEmail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Operations Guide CARD */}
        <div className="lg:col-span-4 bg-[#1a365d] text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(49,151,149,0.25),transparent_40%)]" />
          <div className="relative z-10 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
              <LucideIcon name="ShieldAlert" size={16} className="text-teal-400" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-sm tracking-wide">Cloud Real-time Engine</h3>
              <p className="text-slate-300 text-[11px] leading-relaxed font-light">
                This administrative workspace binds directly down to your deployed Google Firebase Firestore instance. 
                All document insertions, updates, and removals take live effect instantly on target pages.
              </p>
            </div>
            
            <div className="pt-2 border-t border-white/10 text-[10px] font-mono space-y-1">
              <div>Secure Sync: Enabled</div>
              <div>Port Standard: Ingress Reverse</div>
              <div>Auth Token: Firebase standard</div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
