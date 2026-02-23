import { getInitials } from '@/lib/utils';

const COLORS = [
  'bg-indigo-500', 'bg-purple-500', 'bg-pink-500',
  'bg-blue-500', 'bg-teal-500', 'bg-orange-500',
];

function colorForName(name: string): string {
  const idx = name.charCodeAt(0) % COLORS.length;
  return COLORS[idx];
}

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  src?: string;
}

const SIZE_CLASSES = {
  sm: 'w-6 h-6 text-xs',
  md: 'w-8 h-8 text-sm',
  lg: 'w-10 h-10 text-base',
};

export function Avatar({ name, size = 'md', src }: AvatarProps) {
  const sizeClass = SIZE_CLASSES[size];
  const colorClass = colorForName(name);

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeClass} rounded-full object-cover flex-shrink-0`}
        title={name}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} ${colorClass} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0`}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}

export function AvatarGroup({ names, max = 3 }: { names: string[]; max?: number }) {
  const visible = names.slice(0, max);
  const rest = names.length - max;
  return (
    <div className="flex -space-x-2">
      {visible.map(name => (
        <Avatar key={name} name={name} size="sm" />
      ))}
      {rest > 0 && (
        <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 text-xs flex items-center justify-center font-medium border border-white">
          +{rest}
        </div>
      )}
    </div>
  );
}
