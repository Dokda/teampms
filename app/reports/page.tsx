import { mockMemberWorkload, mockMonthlyCompletion, mockStatusDistribution } from '@/lib/mock-data';
import { ReportCharts } from '@/components/reports/ReportCharts';

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">팀 리포트</h1>
        <p className="text-sm text-gray-500 mt-1">팀의 생산성과 진행 상황을 분석합니다.</p>
      </div>
      <ReportCharts
        memberWorkload={mockMemberWorkload}
        monthlyCompletion={mockMonthlyCompletion}
        statusDistribution={mockStatusDistribution}
      />
    </div>
  );
}
