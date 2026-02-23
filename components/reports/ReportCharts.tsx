'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie,
  Cell, Legend,
} from 'recharts';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';

interface MemberWorkload {
  name: string;
  completed: number;
  inProgress: number;
  todo: number;
}

interface MonthlyCompletion {
  month: string;
  rate: number;
}

interface StatusDistribution {
  name: string;
  value: number;
  fill: string;
}

interface ReportChartsProps {
  memberWorkload: MemberWorkload[];
  monthlyCompletion: MonthlyCompletion[];
  statusDistribution: StatusDistribution[];
}

export function ReportCharts({ memberWorkload, monthlyCompletion, statusDistribution }: ReportChartsProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Member workload */}
        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold text-gray-900">팀원별 완료 태스크</h2>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={memberWorkload} margin={{ top: 4, right: 8, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="completed" name="완료" fill="#22C55E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* Status distribution */}
        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold text-gray-900">상태별 태스크 분포</h2>
          </CardHeader>
          <CardBody className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {statusDistribution.map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Monthly trend */}
      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold text-gray-900">월별 완료율 추이</h2>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyCompletion} margin={{ top: 4, right: 16, left: -16, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} unit="%" />
              <Tooltip formatter={(v) => [v !== undefined ? `${v}%` : '-', '완료율']} />
              <Line
                type="monotone"
                dataKey="rate"
                name="완료율"
                stroke="#6366F1"
                strokeWidth={2.5}
                dot={{ fill: '#6366F1', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>
    </div>
  );
}
