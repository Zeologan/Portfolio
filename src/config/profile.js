import profileData from "../../data/profile.json" with { type: "json" };

/**
 * Single source of truth for Rohit's profile, role, joinDate, and public links.
 * Sourced from data/profile.json so frontend JS and backend Python read identical values.
 */
export const profile = profileData;
