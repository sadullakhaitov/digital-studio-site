import { LayoutTemplate, Globe, Bot, Presentation, type LucideIcon } from "lucide-react";
import type { Service } from "@/content/services";

export const serviceIconMap: Record<Service["icon"], LucideIcon> = {
  LayoutTemplate,
  Globe,
  Bot,
  Presentation,
};
