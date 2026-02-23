'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';

interface MemberWorkload {
  name: string;
  completed: number;
  inProgress: number;
  todo: number;
}

interface DashboardChartsProps {
  memberWorkload: MemberWorkload[];
}

export function DashboardCharts({ memberWorkload }: DashboardChartsProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <h2 className="text-base font-semibold text-gray-900">팀원별 업무 현황</h2>
      </CardHeader>
      <CardBody>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={memberWorkload} margin={{ top: 4, right: 8, left: -16, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="completed" name="완료" fill="#22C55E" radius={[4, 4, 0, 0]} stackId="a" />
            <Bar dataKey="inProgress" name="진행중" fill="#6366F1" radius={[0, 0, 0, 0]} stackId="a" />
            <Bar dataKey="todo" name="대기" fill="#E5E7EB" radius={[4, 4, 0, 0]} stackId="a" />
          </BarChart>
        </ResponsiveContainer>
      </CardBody>
    </Card>
  );
}
