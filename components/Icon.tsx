import {
  BadgeCheck,
  BarChart3,
  Blocks,
  BookOpen,
  Bot,
  BrainCircuit,
  Briefcase,
  Building2,
  CarFront,
  ClipboardCheck,
  Cog,
  Cpu,
  Factory,
  FileCheck2,
  FlaskConical,
  GraduationCap,
  Handshake,
  Landmark,
  Layers,
  Lightbulb,
  Network,
  PenTool,
  Presentation,
  ScrollText,
  Target,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/data/profile";

const iconMap: Record<IconName, LucideIcon> = {
  graduation: GraduationCap,
  flask: FlaskConical,
  building: Building2,
  university: Landmark,
  factory: Factory,
  wrench: Wrench,
  cpu: Cpu,
  car: CarFront,
  briefcase: Briefcase,
  brain: BrainCircuit,
  layers: Layers,
  book: BookOpen,
  badge: BadgeCheck,
  fileCheck: FileCheck2,
  clipboard: ClipboardCheck,
  chart: BarChart3,
  users: Users,
  presentation: Presentation,
  target: Target,
  blocks: Blocks,
  lightbulb: Lightbulb,
  network: Network,
  cog: Cog,
  pen: PenTool,
  bot: Bot,
  scroll: ScrollText,
  handshake: Handshake,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.8,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  const Glyph = iconMap[name];
  return <Glyph aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
