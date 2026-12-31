import React from "react";
import {
  AppWindow,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarDays,
  CreditCard,
  FolderSearch,
  Globe,
  GraduationCap,
  HeartHandshake,
  Home,
  LayoutDashboard,
  MessageCircle,
  Newspaper,
  Plane,
  RefreshCw,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Ticket,
  UserCheck,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";

const iconMap = {
  Building2,
  Briefcase,
  Rocket,
  ShoppingBag,
  CalendarCheck,
  Newspaper,
  UtensilsCrossed,
  GraduationCap,
  Stethoscope,
  Home,
  Plane,
  Ticket,
  HeartHandshake,
  FolderSearch,
  AppWindow,
  RefreshCw,
  LayoutDashboard,
  UserCheck,
  ShieldCheck,
  CreditCard,
  MessageCircle,
  CalendarDays,
  Search,
  Bot,
  BarChart3,
  Globe,
  Server,
  Wrench,
};

export type IconName = keyof typeof iconMap;

export function DynamicIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden="true" />;
}
