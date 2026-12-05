// PropMate AI — Public pricing page ("/pricing").
// Shows four monthly plans: Free, Solo, Pro and Agency.
// Paid plans are not on sale yet, so every button sends visitors to sign up on
// the Free plan. This page deliberately does NOT call the checkout route.
// Plan limits shown here must match backend/config/planLimits.js.

import Link from "next/link";
import type { ReactNode } from "react";

// One line in a plan's feature list
interface Feature {
  text: string;
  included: boolean;
  highlight: "green" | "blue" | "gold" | null;
}

// Everything needed to draw one plan card
interface Plan {
  name: string; // shown in capitals at the top of the card
  monthlyPrice: number; // US dollars per month
  nameColor: string; // colour of the icon and plan name
  priceColor: string;
  unitColor: string; // colour of the "/mo" text
  cardBackground: string;
  cardBorder: string;
  iconShapes: ReactNode; // the SVG shapes drawn inside the plan icon
  features: Feature[];
  buttonLabel: string;
  buttonBackground: string;
  buttonTextColor: string;
  buttonFontWeight: number;
}

// Text colour for each feature highlight
const HIGHLIGHT_COLORS = {
  green: "#4AE88A",
  blue: "#4A9EFF",
  gold: "#F5C842",
};

const PLANS: Plan[] = [
  {
    name: "FREE",
    monthlyPrice: 0,
    nameColor: "#9BAFC4",
    priceColor: "#9BAFC4",
    unitColor: "#6B7280",
    cardBackground: "#0F1A2E",
    cardBorder: "1px solid #1A2D4A",
    iconShapes: (
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </>
    ),
    features: [
      { text: "1 property", included: true, highlight: null },
      { text: "5 tenants", included: true, highlight: null },
      { text: "Lease management", included: true, highlight: null },
      { text: "Maintenance requests", included: true, highlight: null },
      { text: "Image gallery", included: true, highlight: null },
      { text: "AI features", included: false, highlight: null },
      { text: "Analytics dashboard", included: false, highlight: null },
      { text: "Team roles", included: false, highlight: null },
    ],
    buttonLabel: "Get started free",
    buttonBackground: "#1A2D4A",
    buttonTextColor: "#9BAFC4",
    buttonFontWeight: 600,
  },
  {
    name: "SOLO",
    monthlyPrice: 9,
    nameColor: "#4AE88A",
    priceColor: "#4AE88A",
    unitColor: "#8AB4D4",
    cardBackground: "#0F1A2E",
    cardBorder: "1px solid #1A2D4A",
    iconShapes: (
      <>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" />
      </>
    ),
    features: [
      { text: "Up to 10 properties", included: true, highlight: null },
      { text: "Unlimited tenants", included: true, highlight: null },
      { text: "All Free features", included: true, highlight: null },
      { text: "AI rent suggestions", included: true, highlight: "green" },
      { text: "Analytics dashboard", included: false, highlight: null },
      { text: "Team roles", included: false, highlight: null },
    ],
    buttonLabel: "Start on Free",
    buttonBackground: "#4AE88A",
    buttonTextColor: "#0B1120",
    buttonFontWeight: 700,
  },
  {
    name: "PRO",
    monthlyPrice: 29,
    nameColor: "#4A9EFF",
    priceColor: "#FFFFFF",
    unitColor: "#8AB4D4",
    cardBackground: "#0D1F3A",
    cardBorder: "2px solid #4A9EFF",
    iconShapes: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="2" />
        <path d="M2 8h20M2 16h20M8 2v20M16 2v20" />
      </>
    ),
    features: [
      { text: "Up to 50 properties", included: true, highlight: null },
      { text: "Unlimited tenants", included: true, highlight: null },
      { text: "All Solo features", included: true, highlight: null },
      { text: "Analytics dashboard", included: true, highlight: "blue" },
      { text: "Team roles", included: false, highlight: null },
    ],
    buttonLabel: "Start on Free",
    buttonBackground: "#4A9EFF",
    buttonTextColor: "#FFFFFF",
    buttonFontWeight: 700,
  },
  {
    name: "AGENCY",
    monthlyPrice: 79,
    nameColor: "#F5C842",
    priceColor: "#F5C842",
    unitColor: "#8AB4D4",
    cardBackground: "#0F1A2E",
    cardBorder: "1px solid #1A2D4A",
    iconShapes: (
      <>
        <path d="M2 5l4.5 11h11L22 5l-5 6.5L12 4l-5 7.5L2 5z" />
        <line x1="5" y1="21" x2="19" y2="21" />
      </>
    ),
    features: [
      { text: "Unlimited properties", included: true, highlight: null },
      { text: "Unlimited tenants", included: true, highlight: null },
      { text: "All Pro features", included: true, highlight: null },
      { text: "All AI features", included: true, highlight: "gold" },
      { text: "Analytics dashboard", included: true, highlight: "gold" },
      { text: "Team roles & admin panel", included: true, highlight: "gold" },
    ],
    buttonLabel: "Start on Free",
    buttonBackground: "#F5C842",
    buttonTextColor: "#0B1120",
    buttonFontWeight: 700,
  },
];

// Draws one feature line: a tick or cross, then the text (struck through if not included)
function FeatureRow({ feature }: { feature: Feature }) {
  let color = "#CBD5E1";
  let iconColor = "#4A9EFF";

  if (!feature.included) {
    color = "#475569";
    iconColor = "#475569";
  } else if (feature.highlight) {
    color = HIGHLIGHT_COLORS[feature.highlight];
    iconColor = HIGHLIGHT_COLORS[feature.highlight];
  }

  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "13px" }}>
      <span
        style={{
          color: iconColor,
          fontWeight: 700,
          fontSize: "13px",
          flexShrink: 0,
          lineHeight: "1.5",
          marginTop: "1px",
          width: "14px",
        }}
      >
        {feature.included ? "✓" : "✗"}
      </span>
      <span
        style={{
          color,
          fontSize: "14px",
          lineHeight: "1.5",
          textDecoration: feature.included ? "none" : "line-through",
        }}
      >
        {feature.text}
      </span>
    </div>
  );
}

// Draws one plan card: icon, name, monthly price, feature list and sign-up button
function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      style={{
        background: plan.cardBackground,
        border: plan.cardBorder,
        borderRadius: "20px",
        padding: "32px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke={plan.nameColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {plan.iconShapes}
        </svg>
        <span style={{ color: plan.nameColor, fontSize: "13px", fontWeight: 700, letterSpacing: "2px" }}>
          {plan.name}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "28px" }}>
        <span style={{ fontSize: "48px", fontWeight: 800, color: plan.priceColor, lineHeight: 1 }}>
          ${plan.monthlyPrice}
        </span>
        <span style={{ color: plan.unitColor, fontSize: "15px" }}>/mo</span>
      </div>

      <div style={{ flex: 1, marginBottom: "32px" }}>
        {plan.features.map((feature) => (
          <FeatureRow key={feature.text} feature={feature} />
        ))}
      </div>

      {/* Every button goes to sign-up until paid plans are live */}
      <Link
        href="/register"
        style={{
          display: "block",
          textAlign: "center",
          background: plan.buttonBackground,
          color: plan.buttonTextColor,
          padding: "14px 24px",
          borderRadius: "10px",
          textDecoration: "none",
          fontWeight: plan.buttonFontWeight,
          fontSize: "15px",
        }}
      >
        {plan.buttonLabel}
      </Link>
    </div>
  );
}

// Renders the full pricing page: heading, the four plan cards and the footnotes
export default function PricingPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#0B1120", color: "#FFFFFF" }}>
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* Eyebrow */}
        <p
          style={{
            textAlign: "center",
            color: "#F5C842",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "3px",
            marginBottom: "16px",
          }}
        >
          SIMPLE PRICING
        </p>

        {/* H1 */}
        <h1
          className="mx-auto max-w-2xl text-center"
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: "16px",
          }}
        >
          AI-powered management. Human-friendly pricing.
        </h1>

        {/* Subtext */}
        <p style={{ textAlign: "center", color: "#8AB4D4", fontSize: "18px", marginBottom: "64px" }}>
          No per-unit fees. No setup fees. Monthly plans.
        </p>

        {/* Plan cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        {/* Paid plans are not on sale yet */}
        <p style={{ textAlign: "center", color: "#8AB4D4", fontSize: "14px", marginTop: "32px" }}>
          Paid plans open soon. Start on Free and we&apos;ll let you know.
        </p>

        {/* Footer features note */}
        <p style={{ textAlign: "center", color: "#3D5470", fontSize: "13px", marginTop: "48px" }}>
          All plans include · SSL security · Cloud storage · No setup fees
        </p>
      </div>
    </div>
  );
}
