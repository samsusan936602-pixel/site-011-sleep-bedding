import assert from 'node:assert/strict';
import { createLocalAccount, signInLocalAccount, readLocalSession, clearLocalSession, deleteLocalAccount, ACCOUNTS_KEY } from '../lib/local-account.ts';
class MemoryStorage {
  data = new Map();
  getItem(key) { return this.data.get(key) ?? null; }
  setItem(key, value) { this.data.set(key, String(value)); }
  removeItem(key) { this.data.delete(key); }
}
Object.defineProperty(globalThis, 'localStorage', { value: new MemoryStorage(), configurable: true });
Object.defineProperty(globalThis, 'sessionStorage', { value: new MemoryStorage(), configurable: true });
const password = 'Test-only-long-passphrase!';
await assert.rejects(createLocalAccount('Test', 'test@example.com', 'short'));
await createLocalAccount('Test', ' TEST@example.com ', password);
assert.equal(readLocalSession().email, 'test@example.com');
assert.ok(!localStorage.getItem(ACCOUNTS_KEY).includes(password));
await assert.rejects(createLocalAccount('Test', 'test@example.com', password));
clearLocalSession();
assert.equal(readLocalSession(), null);
await assert.rejects(signInLocalAccount('test@example.com', 'wrong-password'));
await assert.rejects(signInLocalAccount('missing@example.com', password));
assert.equal((await signInLocalAccount('TEST@example.com', password)).name, 'Test');
await createLocalAccount('Other', 'other@example.com', password);
const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY));
assert.notEqual(accounts[0].hash, accounts[1].hash);
deleteLocalAccount('other@example.com');
assert.equal(readLocalSession(), null);
assert.equal(JSON.parse(localStorage.getItem(ACCOUNTS_KEY)).length, 1);
await assert.rejects(signInLocalAccount('other@example.com', password));
localStorage.setItem(ACCOUNTS_KEY, 'not-json');
await assert.rejects(signInLocalAccount('test@example.com', password));
console.log('PASS: local registration, duplicate checks, salted password hashes, invalid-password rejection, session, deletion and corrupt-storage handling.');
