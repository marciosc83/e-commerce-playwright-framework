export type Account =
  | 'STANDARD_USER'
  | 'LOCKED_OUT_USER'
  | 'PROBLEM_USER'
  | 'PERFORMANCE_GLITCH_USER'
  | 'ERROR_USER'
  | 'VISUAL_USER';

export function requiredEnv(name: Account | 'SECRET_KEY'): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}
