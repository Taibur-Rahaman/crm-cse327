'use client';

import React, { useState, useEffect } from 'react';
import { StatCard } from '@/components/dashboard/StatCard';
import { IssueList } from '@/components/issues/IssueList';
import {
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalOpenIssues: 5,
    totalClosedIssues: 12,
    totalInProgress: 3,
    totalContacts: 45,
  });

  useEffect(() => {
    // In a real app, fetch stats from API
    // For demo, using static data
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Open Issues"
          value={stats.totalOpenIssues}
          icon={<ExclamationTriangleIcon className="h-8 w-8 text-white" />}
          color="bg-yellow-500"
          trend={{ value: 12, isPositive: false }}
        />
        <StatCard
          title="In Progress"
          value={stats.totalInProgress}
          icon={<ClockIcon className="h-8 w-8 text-white" />}
          color="bg-blue-500"
          trend={{ value: 5, isPositive: true }}
        />
        <StatCard
          title="Closed Issues"
          value={stats.totalClosedIssues}
          icon={<CheckCircleIcon className="h-8 w-8 text-white" />}
          color="bg-green-500"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Total Contacts"
          value={stats.totalContacts}
          icon={<UserGroupIcon className="h-8 w-8 text-white" />}
          color="bg-purple-500"
        />
      </div>

      {/* Recent Issues */}
      <div className="mt-8">
        <IssueList />
      </div>
    </div>
  );
}
