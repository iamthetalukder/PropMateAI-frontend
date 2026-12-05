// PropMate AI — Plan limits: the single place the backend defines what each plan allows.
// Prices are NOT stored here (they live in the payment provider); only usage limits are.
// A limit of null means "unlimited".
//
// Where the numbers come from:
//   free   — the current Free limits, kept as-is (1 property, 5 tenants)
//   solo   — product brief §5.1: up to 10 properties, unlimited tenants/leases
//   pro    — product brief §5.1: up to 50 properties (tenants stay unlimited, as in Solo)
//   agency — product brief §5.1: unlimited properties

const PLAN_LIMITS = {
  free: { label: "Free", maxProperties: 1, maxTenants: 5 },
  solo: { label: "Solo", maxProperties: 10, maxTenants: null },
  pro: { label: "Pro", maxProperties: 50, maxTenants: null },
  agency: { label: "Agency", maxProperties: null, maxTenants: null },
};

// Every valid plan name (used by the User model so the two can never drift apart)
const PLAN_NAMES = Object.keys(PLAN_LIMITS);

// Returns the limits for a plan, falling back to Free for a missing or unknown plan
function getPlanLimits(plan) {
  return PLAN_LIMITS[plan] || PLAN_LIMITS.free;
}

module.exports = { PLAN_LIMITS, PLAN_NAMES, getPlanLimits };
