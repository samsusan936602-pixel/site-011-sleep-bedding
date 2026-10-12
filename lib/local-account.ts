// Device-local profiles, not server identities or authorization.
export const ACCOUNTS_KEY = "janizorvex-local-accounts-v1";
export const SESSION_KEY = "janizorvex-local-session-v1";
interface Profile { name: string; email: string }
interface Account extends Profile { salt: number[]; hash: string }
const normalize = (email: string) => email.trim().toLowerCase();
function accounts(): Account[] {
  const value = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
  if (!Array.isArray(value)) throw new Error("Local account data cannot be read. Clear this site's browser data to start again.");
  return value;
}
async function derive(password: string, salt: number[]) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new Uint8Array(salt), iterations: 600000 }, key, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}
function saveSession(account: Profile): Profile {
  const profile = { name: account.name, email: account.email };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(profile));
  return profile;
}
export async function createLocalAccount(name: string, email: string, password: string) {
  email = normalize(email); name = name.trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a name and valid email address.");
  if (password.length < 12) throw new Error("Use at least 12 characters for your password.");
  if (accounts().some(a => a.email === email)) throw new Error("An account with this email already exists on this browser. Please sign in.");
  const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await derive(password, salt);
  const current = accounts();
  if (current.some(a => a.email === email)) throw new Error("This local account already exists.");
  const account = { name, email, salt, hash };
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...current, account]));
  return saveSession(account);
}
export async function signInLocalAccount(email: string, password: string) {
  const account = accounts().find(a => a.email === normalize(email));
  if (!account || await derive(password, account.salt) !== account.hash) throw new Error("Email or password does not match an account on this browser.");
  return saveSession(account);
}
export function readLocalSession(): Profile | null {
  const session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
  const account = session && accounts().find(a => a.email === session.email);
  return account ? { name: account.name, email: account.email } : null;
}
export function clearLocalSession() { sessionStorage.removeItem(SESSION_KEY); }
export function deleteLocalAccount(email: string) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts().filter(a => a.email !== normalize(email))));
  clearLocalSession();
}
