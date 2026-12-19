import {
  Award,
  Clock,
  Droplets,
  FileCheck,
  Flame,
  Handshake,
  HardHat,
  Layers,
  LayoutGrid,
  Plane,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { GuaranteeIconName, ServiceIconName } from "@/types";

interface IconProps {
  className?: string;
  "aria-hidden"?: boolean;
}

export function ServiceIcon({
  name,
  className,
  "aria-hidden": ariaHidden = true,
}: IconProps & { name: ServiceIconName }) {
  switch (name) {
    case "wrench":
      return <Wrench className={className} aria-hidden={ariaHidden} />;
    case "layers":
      return <Layers className={className} aria-hidden={ariaHidden} />;
    case "flame":
      return <Flame className={className} aria-hidden={ariaHidden} />;
    case "layoutGrid":
      return <LayoutGrid className={className} aria-hidden={ariaHidden} />;
    case "droplets":
      return <Droplets className={className} aria-hidden={ariaHidden} />;
    case "plane":
      return <Plane className={className} aria-hidden={ariaHidden} />;
  }
}

export function GuaranteeIcon({
  name,
  className,
  "aria-hidden": ariaHidden = true,
}: IconProps & { name: GuaranteeIconName }) {
  switch (name) {
    case "shieldCheck":
      return <ShieldCheck className={className} aria-hidden={ariaHidden} />;
    case "hardHat":
      return <HardHat className={className} aria-hidden={ariaHidden} />;
    case "handshake":
      return <Handshake className={className} aria-hidden={ariaHidden} />;
    case "clock":
      return <Clock className={className} aria-hidden={ariaHidden} />;
    case "award":
      return <Award className={className} aria-hidden={ariaHidden} />;
    case "fileCheck":
      return <FileCheck className={className} aria-hidden={ariaHidden} />;
  }
}
