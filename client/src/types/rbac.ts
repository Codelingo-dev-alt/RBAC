export const Role = {
  ADMIN: 'ADMIN',
  USER: 'USER',
  GUEST: 'GUEST',
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export const Permission = {
  READ_DASHBOARD: 'READ_DASHBOARD',
  MANAGE_USERS: 'MANAGE_USERS',
  VIEW_PROFILE: 'VIEW_PROFILE',
} as const;

export type Permission = (typeof Permission)[keyof typeof Permission];
