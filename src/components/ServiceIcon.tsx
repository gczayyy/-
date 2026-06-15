import * as React from 'react';
import {
  Home,
  HardHat,
  BookOpen,
  GraduationCap,
  Megaphone,
  HeartHandshake,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Home,
  HardHat,
  BookOpen,
  GraduationCap,
  Megaphone,
  HeartHandshake,
};

export function ServiceIcon({
  name,
  className = '',
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Home;
  return <Icon className={className} />;
}
