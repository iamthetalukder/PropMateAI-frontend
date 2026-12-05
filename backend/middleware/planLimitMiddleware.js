// PropMate AI — Plan limit middleware.
// Runs before a "create" route and refuses the request when the user's plan
// limit is already reached. It only blocks NEW items: nothing that already
// exists is hidden or deleted, even if an account is over its limit.

const User = require("../models/User");
const Property = require("../models/Property");
const Tenant = require("../models/Tenant");
const { getPlanLimits } = require("../config/planLimits");

// What each limited resource counts, which limit applies, and how to name it in messages
const LIMITED_RESOURCES = {
  properties: {
    model: Property,
    limitKey: "maxProperties",
    singular: "property",
    plural: "properties",
  },
  tenants: {
    model: Tenant,
    limitKey: "maxTenants",
    singular: "tenant",
    plural: "tenants",
  },
};

// Builds a middleware that blocks creating another resource once the plan limit is reached
const enforcePlanLimit = (resourceName) => {
  const resource = LIMITED_RESOURCES[resourceName];
  if (!resource) {
    // Fails at server start-up, so a typo can never silently skip the check
    throw new Error(`enforcePlanLimit: unknown resource "${resourceName}"`);
  }

  return async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id).select("plan");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const limits = getPlanLimits(user.plan);
      const maximumAllowed = limits[resource.limitKey];

      // null means unlimited, so there is nothing to check
      if (maximumAllowed === null) {
        return next();
      }

      const currentCount = await resource.model.countDocuments({
        owner: req.user.id,
      });

      if (currentCount >= maximumAllowed) {
        const noun = maximumAllowed === 1 ? resource.singular : resource.plural;
        return res.status(403).json({
          message: `Your ${limits.label} plan allows up to ${maximumAllowed} ${noun}. See the Pricing page for plans with more.`,
          planLimitReached: true,
          plan: user.plan || "free",
          limit: maximumAllowed,
        });
      }

      next();
    } catch (error) {
      console.error("Plan limit check error:", error);
      res
        .status(500)
        .json({ message: "Could not check your plan limits. Please try again." });
    }
  };
};

module.exports = enforcePlanLimit;
