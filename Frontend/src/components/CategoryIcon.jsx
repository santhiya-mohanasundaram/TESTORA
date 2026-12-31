import React from 'react';
import {
  BookOpen,
  Code2,
  Calculator,
  Brain,
  Briefcase,
  Cpu,
  Layers,
  Award,
  Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  BookOpen,
  Code2,
  Calculator,
  Brain,
  Briefcase,
  Cpu,
  Layers,
  Award,
  Sparkles,
};

export default function CategoryIcon({ name, size = 20, color, strokeWidth = 2 }) {
  const Icon = ICON_MAP[name] || Layers;
  return <Icon size={size} color={color} strokeWidth={strokeWidth} />;
}
