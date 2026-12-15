import {
  Activity,
  BatteryCharging,
  Car,
  CircleDot,
  Fuel,
  Snowflake,
  CircleGauge,
  Droplets,
  Droplet,
  Gauge,
  Armchair,
  ShieldCheck,
  Sparkles,
  Wrench,
  Paintbrush,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceIconName } from '../../config/business';

const map: Record<ServiceIconName, LucideIcon> = {
  diagnostics: Activity,
  brakes: CircleGauge,
  oil: Droplet,
  suspension: Gauge,
  electrical: BatteryCharging,
  repair: Wrench,
  exterior: Car,
  interior: Armchair,
  deepclean: Droplets,
  polish: Sparkles,
  protection: ShieldCheck,
  restore: Paintbrush,
  ac: Snowflake,
  tires: CircleDot,
  injection: Fuel,
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = map[name] ?? Wrench;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.6} />;
}
