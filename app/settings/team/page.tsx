import { mockProfiles } from '@/lib/mock-data';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Shield, Mail } from 'lucide-react';

const ROLE_LABELS: Record<string, string> = {
  owner: '소유자', admin: '관리자', member: '멤버', viewer: '보기 전용',
};
const ROLE_COLORS: Record<string, string> = {
  owner: 'bg-indigo-100 text-indigo-700',
  admin: 'bg-purple-100 text-purple-700',
  member: 'bg-green-100 text-green-700',
  viewer: 'bg-gray-100 text-gray-600',
};

export default function TeamSettingsPage() {
  const members = mockProfiles.map((p, i) => ({
    ...p,
    role: i === 0 ? 'owner' : i === 1 ? 'admin' : 'member',
  }));

  return (
    <div className="p-6 space-y-6 max-w-screen-lg mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">팀 설정</h1>
        <p className="text-sm text-gray-500 mt-1">팀원 관리 및 권한을 설정합니다.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-gray-900">팀원 목록</h2>
            <span className="text-sm text-gray-500">{members.length}명</span>
          </div>
        </CardHeader>
        <div className="divide-y divide-gray-50">
          {members.map(m => (
            <div key={m.id} className="flex items-center gap-4 px-6 py-4">
              <Avatar name={m.full_name} size="md" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{m.full_name}</p>
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                  <Mail className="w-3 h-3" />
                  {m.email}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-gray-400" />
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${ROLE_COLORS[m.role]}`}>
                  {ROLE_LABELS[m.role]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold text-gray-900">팀원 초대</h2>
        </CardHeader>
        <CardBody>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="이메일 주소 입력..."
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="member">멤버</option>
              <option value="admin">관리자</option>
              <option value="viewer">보기 전용</option>
            </select>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              초대 전송
            </button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
