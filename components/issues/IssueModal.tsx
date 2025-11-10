'use client';

import React, { useState } from 'react';
import { Issue, IssueFormData } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Input, TextArea, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface IssueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (issue: Issue) => void;
  issue: Issue | null;
}

export const IssueModal: React.FC<IssueModalProps> = ({
  isOpen,
  onClose,
  onSave,
  issue,
}) => {
  const getInitialFormData = (): IssueFormData => ({
    title: issue?.title || '',
    description: issue?.description || '',
    status: issue?.status || 'open',
    priority: issue?.priority || 'medium',
    assignedToId: issue?.assignedToId || '',
  });
  
  const [formData, setFormData] = useState<IssueFormData>(getInitialFormData());

  const handleClose = () => {
    setFormData(getInitialFormData());
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const savedIssue: Issue = {
      id: issue?.id || Date.now().toString(),
      ...formData,
      createdBy: '1',
      createdAt: issue?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    onSave(savedIssue);
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={issue ? 'Edit Issue' : 'Create Issue'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Enter issue title"
        />

        <TextArea
          label="Description"
          required
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Describe the issue"
          rows={4}
        />

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as Issue['status'] })}
            options={[
              { value: 'open', label: 'Open' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'resolved', label: 'Resolved' },
              { value: 'closed', label: 'Closed' },
            ]}
          />

          <Select
            label="Priority"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value as Issue['priority'] })}
            options={[
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
              { value: 'urgent', label: 'Urgent' },
            ]}
          />
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {issue ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
