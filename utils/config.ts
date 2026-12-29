export const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com';

export const USERS = {
  standard: 'standard_user',
  locked: 'locked_out_user',
  problem: 'problem_user',
  performance: 'performance_glitch_user',
} as const;

export const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';
