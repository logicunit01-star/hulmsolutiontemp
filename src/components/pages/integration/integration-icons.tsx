import {
  Calculator,
  Code2,
  CreditCard,
  MessageSquare,
  Package,
  ReceiptText,
  ShoppingBag,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import type { IntegrationIconKey, IntegrationStatus } from "./integration-data";

export function IntegrationIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: IntegrationIconKey;
  className?: string;
}) {
  switch (icon) {
    case "tax":
      return <ReceiptText className={className} aria-hidden="true" />;
    case "accounting":
      return <Calculator className={className} aria-hidden="true" />;
    case "payments":
      return <CreditCard className={className} aria-hidden="true" />;
    case "ecommerce":
      return <ShoppingBag className={className} aria-hidden="true" />;
    case "delivery":
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case "crm":
      return <Users className={className} aria-hidden="true" />;
    case "inventory":
      return <Package className={className} aria-hidden="true" />;
    case "messaging":
      return <MessageSquare className={className} aria-hidden="true" />;
    case "api":
      return <Code2 className={className} aria-hidden="true" />;
  }
}

export function statusBadgeClasses(status: IntegrationStatus) {
  switch (status) {
    case "ok":
      return "border-primary/25 bg-lime/25 text-ink";
    case "ask":
      return "border-amber-200 bg-amber-50 text-amber-900";
    case "soon":
      return "border-border bg-zinc-100 text-text-muted";
  }
}

export function statusDotClasses(status: IntegrationStatus) {
  switch (status) {
    case "ok":
      return "bg-primary";
    case "ask":
      return "bg-amber-500";
    case "soon":
      return "bg-zinc-400";
  }
}
