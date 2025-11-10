import { IssueList } from '@/components/issues/IssueList';

export default function IssuesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Issues</h1>
      <IssueList />
    </div>
  );
}
