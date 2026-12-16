'use client';

import { useEffect, useState } from 'react';
import { site } from './site';

// Partner links look like odivon.com/urunler?ref=PK7M2QXA. The code is kept in this browser for
// 60 days (first valid code wins, as in the partner contract) and passed on to the product
// application links as `?partner=`, where the business confirms it after signing up.
const KEY = 'odivon-partner-ref';
const TTL_MS = 60 * 24 * 60 * 60 * 1000;
const CODE = /^[A-Z0-9]{4,16}$/;

type Stored = { code: string; at: number };

function read(): Stored | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<Stored>;
    if (typeof value.code !== 'string' || !CODE.test(value.code) || typeof value.at !== 'number') return null;
    if (Date.now() - value.at > TTL_MS) {
      localStorage.removeItem(KEY);
      return null;
    }
    return { code: value.code, at: value.at };
  } catch {
    return null;
  }
}

/** The stored partner code, if it is still within its 60 days. */
export function storedPartnerRef(): string | null {
  return read()?.code ?? null;
}

/** Normalises a code the way MainAPI does (spaces and dashes dropped, upper case). */
export function normalizePartnerCode(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
}

async function isActiveCode(code: string): Promise<boolean> {
  try {
    const response = await fetch(`${site.mainApi}/public/partners/codes/${encodeURIComponent(code)}`);
    if (!response.ok) return response.status >= 500; // API down: keep it, the product checks again.
    const body = (await response.json()) as { data?: { valid?: boolean }; valid?: boolean };
    return (body.data ?? body).valid === true;
  } catch {
    return true;
  }
}

let pending: { search: string; result: Promise<string | null> } | null = null;

/** Saves `?ref=` from the address bar unless an unexpired code is already stored. */
export function capturePartnerRef(search: string): Promise<string | null> {
  // Many components ask at once on the first render: check the code with MainAPI only once.
  if (pending?.search !== search) pending = { search, result: capture(search) };
  return pending.result;
}

async function capture(search: string): Promise<string | null> {
  const existing = read();
  if (existing) return existing.code;
  const param = new URLSearchParams(search).get('ref');
  if (!param) return null;
  const code = normalizePartnerCode(param);
  if (!CODE.test(code) || !(await isActiveCode(code))) return null;
  try {
    localStorage.setItem(KEY, JSON.stringify({ code, at: Date.now() } satisfies Stored));
  } catch {
    // Private mode or storage disabled: the link still works for this page view.
  }
  return code;
}

/**
 * Adds `partner=CODE` to an Odivon product link (product apps keep `ref` for their own customer
 * referral codes). Other links are returned unchanged.
 */
export function withPartnerRef(url: string, code: string | null): string {
  if (!code) return url;
  try {
    const target = new URL(url);
    if (!target.hostname.endsWith('.odivon.com')) return url;
    target.searchParams.set('partner', code);
    return target.toString();
  } catch {
    return url;
  }
}

/** The partner code for this visitor (captured from the address bar on first render). */
export function usePartnerRef(): string | null {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    void capturePartnerRef(window.location.search).then(value => {
      if (active) setCode(value);
    });
    return () => {
      active = false;
    };
  }, []);
  return code;
}
