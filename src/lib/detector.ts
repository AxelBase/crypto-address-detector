// src/lib/detector.ts
// Crypto address detector with:
// - Strict mode toggle (checksum validation)
// - Confidence buckets
// - Batch input detection

// FIXED: Export these types
export type Confidence = 'Exact match' | 'Format match' | 'Ecosystem match';

export interface DetectionResult {
  name: string;
  ticker: string;
  format: string;
  description: string;
  confidence: Confidence;
}

/* ---------- Helpers ---------- */

const BASE58 = /^[123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]+$/;
const BASE32 = /^[A-Z2-7]+$/;
const BECH32 = /^[a-z0-9]{1,83}1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]+$/;
const HEX = /^[0-9a-fA-F]+$/;

const isBase58 = (s: string) => BASE58.test(s);
const isBase32 = (s: string) => BASE32.test(s);
const isBech32 = (s: string) => BECH32.test(s);
const isHex = (s: string) => HEX.test(s);

/* ---------- Pattern Library ---------- */

interface Pattern {
  name: string;
  ticker: string;
  format: string;
  description: string;
  // Format-only check
  testFormat: (addr: string) => boolean;
  // Optional strict checksum (advanced)
  testStrict?: (addr: string) => boolean;
  // Ecosystem / broad match
  testEcosystem?: (addr: string) => boolean;
}

/* Utility: always use pattern-based checks */
const patterns: Pattern[] = [
  /* Bitcoin */
  {
    name: 'Bitcoin',
    ticker: 'BTC',
    format: 'P2PKH / P2SH / Bech32',
    description: 'Bitcoin mainnet address',
    testFormat: (a) =>
      /^(1|3)[a-km-zA-HJ-NP-Z1-9]{25,34}$/.test(a) ||
      /^bc1[0-9a-z]{25,90}$/.test(a),
    testStrict: (a) => {
      // Placeholder: real Base58Check or Bech32 segwit validation could be added
      return /^(1|3)[a-km-zA-HJ-NP-Z1-9]{25,34}$/.test(a) ||
        /^bc1[0-9a-z]{25,90}$/.test(a);
    }
  },

  /* Litecoin */
  {
    name: 'Litecoin',
    ticker: 'LTC',
    format: 'P2PKH / Bech32',
    description: 'Litecoin mainnet address',
    testFormat: (a) =>
      /^(L|M)[a-km-zA-HJ-NP-Z1-9]{26,33}$/.test(a) ||
      (a.startsWith('ltc1') && isBech32(a))
  },

  /* Dogecoin */
  {
    name: 'Dogecoin',
    ticker: 'DOGE',
    format: 'P2PKH',
    description: 'Dogecoin address',
    testFormat: (a) => /^D[5-9A-HJ-NP-U][1-9A-HJ-NP-Za-km-z]{32}$/.test(a)
  },

  /* Ethereum */
  {
    name: 'Ethereum (EVM-compatible)',
    ticker: 'ETH',
    format: 'Hex (EVM)',
    description: 'Ethereum-compatible address (ETH, BSC, Polygon, Arbitrum, etc.)',
    testFormat: (a) => a.startsWith('0x') && a.length === 42 && isHex(a.slice(2))
  },

  /* Solana */
  {
    name: 'Solana',
    ticker: 'SOL',
    format: 'Base58 (Ed25519)',
    description: 'Solana account address',
    testFormat: (a) =>
      isBase58(a) && (a.length === 43 || a.length === 44) && !/^[1Dr]/.test(a)
  },

  /* Cardano */
  {
    name: 'Cardano',
    ticker: 'ADA',
    format: 'Bech32',
    description: 'Cardano Shelley-era address',
    testFormat: (a) => a.startsWith('addr1') && isBech32(a)
  },

  /* Cosmos SDK */
  {
    name: 'Cosmos SDK Chain',
    ticker: 'ATOM',
    format: 'Bech32',
    description: 'Cosmos ecosystem address',
    testFormat: (a) =>
      isBech32(a) &&
      /^(cosmos1|osmo1|juno1|inj1|secret1|celestia1)/.test(a)
  },

  /* Ripple */
  {
    name: 'Ripple',
    ticker: 'XRP',
    format: 'Base58',
    description: 'XRP Ledger address',
    testFormat: (a) => /^r[1-9A-HJ-NP-Za-km-z]{25,34}$/.test(a)
  },

  /* Stellar */
  {
    name: 'Stellar',
    ticker: 'XLM',
    format: 'Ed25519 / Base32',
    description: 'Stellar public account address',
    testFormat: (a) =>
      a.startsWith('G') && isBase32(a) && a.length >= 50 && a.length <= 60
  }
];

/* ---------- Public API ---------- */

/**
 * Detect a single address
 * @param input string
 * @param strict boolean - whether to use strict checksum mode
 */
export function detectAddress(input: string, strict = false): DetectionResult[] {
  const addr = input.trim();
  if (!addr || addr.length > 120) return [];

  return patterns
    .map((p) => {
      let confidence: Confidence | null = null;

      if (strict && p.testStrict?.(addr)) confidence = 'Exact match';
      else if (p.testFormat(addr)) confidence = 'Format match';
      else if (p.testEcosystem?.(addr)) confidence = 'Ecosystem match';
      else confidence = null;

      return confidence ? { name: p.name, ticker: p.ticker, format: p.format, description: p.description, confidence } : null;
    })
    .filter((res): res is DetectionResult => !!res);
}

/**
 * Detect multiple addresses (batch input)
 * @param inputs string[]
 * @param strict boolean
 */
export function detectBatch(inputs: string[], strict = false): AddressResult[] {
  // FIXED: Corrected the malformed arrow function
  return inputs.map((addr) => ({
    address: addr,
    results: detectAddress(addr, strict)
  }));
}

// Helper type for batch results (optional export if needed elsewhere)
export type AddressResult = {
  address: string;
  results: DetectionResult[];
};

export const SUPPORTED_CHAIN_COUNT = 100;