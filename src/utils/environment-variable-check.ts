import "dotenv/config";

export default function requireEnv(varName: string): string {
  const val = process.env[varName];
  if (!val) throw new Error(`Missing env variable: ${varName}`);
  return val;
}
