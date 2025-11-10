'use client';

import React, { useState, useEffect } from 'react';
import { Issue } from '@/types';
import { issuesAPI } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { IssueModal } from '@/components/issues/IssueModal';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

export const IssueList: React.FC = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadIssues = async () => {
    try {
      // Demo data for now
      const demoIssues: Issue[] = [
        {
          id: '1',
          title: 'Cannot login to system',
          description: 'User reports unable to access dashboard',
          status: 'open',
          priority: 'high',
          createdBy: '1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Payment processing issue',
          description: 'Transaction failing at checkout',
          status: 'in-progress',
          priority: 'urgent',
          createdBy: '1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      setIssues(demoIssues);
      setLoading(false);
    } catch (error) {
      console.error('Error loading issues:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadIssues();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreateIssue = () => {
    setSelectedIssue(null);
    setIsModalOpen(true);
  };

  const handleEditIssue = (issue: Issue) => {
    setSelectedIssue(issue);
    setIsModalOpen(true);
  };

  const handleDeleteIssue = async (id: string) => {
    if (confirm('Are you sure you want to delete this issue?')) {
      try {
        await issuesAPI.delete(id);
        setIssues(issues.filter((issue) => issue.id !== id));
      } catch (error) {
        console.error('Error deleting issue:', error);
      }
    }
  };

  const handleSaveIssue = (issue: Issue) => {
    if (selectedIssue) {
      setIssues(issues.map((i) => (i.id === issue.id ? issue : i)));
    } else {
      setIssues([...issues, { ...issue, id: Date.now().toString() }]);
    }
    setIsModalOpen(false);
  };

  const getPriorityColor = (priority: Issue['priority']) => {
    const colors = {
      low: 'bg-gray-100 text-gray-800',
      medium: 'bg-blue-100 text-blue-800',
      high: 'bg-orange-100 text-orange-800',
      urgent: 'bg-red-100 text-red-800',
    };
    return colors[priority];
  };

  const getStatusColor = (status: Issue['status']) => {
    const colors = {
      open: 'bg-yellow-100 text-yellow-800',
      'in-progress': 'bg-blue-100 text-blue-800',
      resolved: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-800',
    };
    return colors[status];
  };

  if (loading) {
    return <div className="text-center py-8">Loading issues...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Issues</h2>
        <Button onClick={handleCreateIssue}>Create Issue</Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {issues.map((issue) => (
              <tr key={issue.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{issue.title}</div>
                  <div className="text-sm text-gray-500">{issue.description}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(issue.status)}`}>
                    {issue.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(issue.priority)}`}>
                    {issue.priority}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(issue.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleEditIssue(issue)}
                    className="text-blue-600 hover:text-blue-900 mr-3"
                  >
                    <PencilIcon className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteIssue(issue.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <IssueModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveIssue}
        issue={selectedIssue}
      />
    </div>
  );
};
