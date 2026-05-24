// ── Plan hierarchy ─────────────────────────────────────────────────────────
export const PLANS = {
  free: { level: 0, label: 'Free',  price: 0  },
  pro:  { level: 1, label: 'Pro',   price: 12 },
  team: { level: 2, label: 'Team',  price: 29 },
};

// ── Feature → minimum plan required ───────────────────────────────────────
export const FEATURES = {
  goals_unlimited:    'pro',
  tasks_unlimited:    'pro',
  habits_unlimited:   'pro',
  ai_decisions:       'pro',
  activity_tracker:   'pro',
  advanced_analytics: 'pro',
  api_access:         'pro',
  team_workspace:     'team',
  // Free limits
  goals_limit:    3,
  tasks_limit:    10,
  habits_limit:   5,
};

// ── Check if user's plan satisfies a feature requirement ──────────────────
export const canAccess = (userPlan = 'free', feature) => {
  const requiredPlan = FEATURES[feature];
  if (!requiredPlan) return true; // feature not gated
  return (PLANS[userPlan]?.level ?? 0) >= (PLANS[requiredPlan]?.level ?? 99);
};

// ── Check if user is within a free-plan numeric limit ─────────────────────
export const withinLimit = (userPlan = 'free', limitKey, currentCount) => {
  if (userPlan !== 'free') return true;
  const limit = FEATURES[limitKey];
  return typeof limit === 'number' ? currentCount < limit : true;
};

// ── Get upgrade prompt for a locked feature ────────────────────────────────
export const upgradePrompt = (feature) => {
  const map = {
    ai_decisions:       'AI Decision Engine is a Pro feature.',
    activity_tracker:   'Activity Tracker is a Pro feature.',
    advanced_analytics: 'Advanced Analytics requires Pro.',
    goals_unlimited:    'Free plan is limited to 3 active goals.',
    tasks_unlimited:    'Free plan is limited to 10 active tasks.',
    habits_unlimited:   'Free plan is limited to 5 habits.',
  };
  return map[feature] || 'This feature requires a Pro plan.';
};
