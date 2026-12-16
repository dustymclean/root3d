// OSINT Field Kit — category copy and the buy-it-for-life product board (TECHSUGGEST #2).
// Prices are street prices checked Dec 16, 2026 and change often; confirm before quoting.
// Safety and policy lines cite CISA, NIST, NSA and the FCC (U.S. Government). FIPS claims are
// checked against NIST's Cryptographic Module Validation Program (CMVP) certificate list.
// Other product specs come from each maker's own documentation.

export const osintKit = {
  title: 'OSINT Field Kit',
  headline: 'Portable hardware for private researchers',
  tagline: 'Hardware specifications, memory modules, and physical network isolation keys for safe security analysis on the move.',
  intro: [
    'Open-source research on the road means hotel Wi-Fi, airport chargers and a laptop that can walk off. Most of the fix is physical: what you plug in, what you carry, and what never touches a network you do not control.',
    'Everything on this page maps to published U.S. government guidance. CISA calls phishing-resistant MFA the gold standard and names FIDO/WebAuthn as the only widely available form. Every drive we list as FIPS has a certificate number you can look up yourself on NIST’s validated-module list.',
  ],
  sources: [
    { label: 'CISA — Implementing Phishing-Resistant MFA', url: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf' },
    { label: 'NIST CMVP — Validated Modules', url: 'https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules' },
    { label: 'NSA — Securing Wireless Devices in Public Settings', url: 'https://www.nsa.gov/Press-Room/News-Highlights/Article/Article/2711968/nsa-issues-guidance-on-securing-wireless-devices-in-public-settings' },
    { label: 'FCC — Juice Jacking tips', url: 'https://www.fcc.gov/juice-jacking-tips-to-avoid-it' },
    { label: 'FCC — Jamming is against the law', url: 'https://www.fcc.gov/general/jamming-cell-phones-and-gps-equipment-against-law' },
  ],
};

export type KitCategory = { slug: string; title: string; blurb: string; detail: string; includes: string[] };

export const kitCategories: KitCategory[] = [
  {
    slug: 'keys',
    title: 'Physical Security Keys',
    blurb: 'FIDO2 hardware keys that stop phishing at the sign-in screen.',
    detail:
      'A security key you tap is the strongest everyday sign-in there is. CISA calls phishing-resistant MFA the gold standard and names FIDO/WebAuthn as the only widely available form. We carry FIPS 140-3 validated keys for regulated work, open-source keys for people who want to audit the firmware, and low-cost backups so nobody locks themselves out.',
    includes: ['FIPS 140-3 validated keys (NIST cert #5291)', 'Open-source firmware keys', 'Budget backup keys'],
  },
  {
    slug: 'storage',
    title: 'Encrypted Storage Modules',
    blurb: 'Hardware-encrypted drives with a CMVP certificate behind every claim.',
    detail:
      'Per NIST, a product called “FIPS compliant” has not gone through validation. Only a validated module meets the requirement. Every drive here has an active certificate number on NIST’s list, an on-device keypad or PIN, and AES-256 encryption done in the drive’s own hardware so it does not depend on the computer you plug it into.',
    includes: ['FIPS 140-3 Level 3 keypad drives', 'Certificate numbers listed', 'Separate case and personal media'],
  },
  {
    slug: 'isolation',
    title: 'Network Isolation & Shielding',
    blurb: 'Travel routers, Faraday bags, data blockers and a clean live OS.',
    detail:
      'NSA advises avoiding public Wi-Fi and using a personal hotspot or VPN instead. The FCC warns travelers off free USB charging stations. This kit covers both: a travel router you own, charge-only adapters, your own battery, shielding pouches for devices you are not using, and a live-boot USB that leaves nothing on the host. Shielding your own device is legal; broadcasting a jammer is a federal violation, and we do not sell jammers.',
    includes: ['OpenWrt travel routers', 'Faraday bags and data blockers', 'Live-boot USB environment'],
  },
];

export const bifl = {
  title: 'Buy-it-for-life materials',
  intro: 'Field gear has to survive a keychain, a truck console and a Mississippi summer. We only carry hardware you can verify, maintain and keep using for years.',
  points: [
    { title: 'Validated, not “compliant”', text: 'Every FIPS claim on this page has an active NIST CMVP certificate with a sunset date years out. If a seller cannot give you a certificate number, it is not validated.' },
    { title: 'Sealed, crush-rated bodies', text: 'Keys and drives rated IP57–IP68 by their makers. Yubico rates the 5 Series at 100,000+ insertions and up to 25 N·m crush.' },
    { title: 'No batteries in the keys', text: 'Security keys draw power from the port or NFC field, so there is no cell to swell or die in a drawer.' },
    { title: 'Open firmware where it counts', text: 'Nitrokey publishes its hardware and firmware as open source, so independent reviewers can check what runs on the key.' },
    { title: 'Updatable routers', text: 'OpenWrt-based travel routers keep getting firmware updates. GL.iNet models already sold in the U.S. stay eligible for updates under the FCC’s waiver.' },
    { title: 'Standard ports only', text: 'USB-C, USB-A and NFC. No proprietary cables, so a lost cord is a gas-station fix, not a reorder.' },
  ],
};

export type BoardItem = {
  n: number;
  category: 'Keys' | 'Storage' | 'Isolation';
  name: string;
  maker: string;
  price: string;
  why: string;
  url: string;
};

export const productBoard: BoardItem[] = [
  { n: 1, category: 'Keys', name: 'YubiKey 5C NFC FIPS (140-3)', maker: 'Yubico', price: '$88', why: 'FIPS 140-3 validated, NIST CMVP cert #5291 (Overall Level 2, Physical Level 3). FIDO2, PIV smart card and OpenPGP in one key. USB-C plus NFC for phones.', url: 'https://www.yubico.com/product/yubikey-5-fips-140-3-series/yubikey-5c-nfc-fips-140-3/' },
  { n: 2, category: 'Keys', name: 'Security Key C NFC', maker: 'Yubico', price: '$29', why: 'FIDO-only backup key. Register it on every account and lock it up at home so a lost key never locks you out.', url: 'https://www.yubico.com/product/security-key-c-nfc-by-yubico-black/' },
  { n: 3, category: 'Keys', name: 'Nitrokey 3C NFC', maker: 'Nitrokey', price: '~€59', why: 'Open-source hardware and firmware, made in Germany. FIDO2, one-time passwords and OpenPGP with an EAL 6+ secure element.', url: 'https://shop.nitrokey.com/shop/nk3cn-nitrokey-3c-nfc-148' },
  { n: 4, category: 'Keys', name: 'Nitrokey Passkey', maker: 'Nitrokey', price: '~€29', why: 'Low-cost open-source FIDO2 key built on the Nitrokey 3 firmware. A good backup for the 3C.', url: 'https://shop.nitrokey.com/shop/nkpk-nitrokey-passkey-418' },
  { n: 5, category: 'Storage', name: 'IronKey Keypad 200C (USB-C)', maker: 'Kingston', price: '~$136–190 (32 GB)', why: 'FIPS 140-3 Level 3, NIST CMVP cert #5133. Onboard keypad, AES-256 XTS in hardware, IP57, read-only mode. Works with any OS.', url: 'https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5133' },
  { n: 6, category: 'Storage', name: 'IronKey D500S', maker: 'Kingston', price: 'Quote', why: 'FIPS 140-3 Level 3, NIST CMVP cert #5029. Hardware AES-256 for moving case files between machines.', url: 'https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5029' },
  { n: 7, category: 'Storage', name: 'Aegis Secure Key 3.0', maker: 'Apricorn', price: 'Quote', why: 'Keypad drive validated to FIPS 140-3, NIST CMVP cert #5517 (Sept 2026). No software to install on the host.', url: 'https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules' },
  { n: 8, category: 'Isolation', name: 'Beryl AX (GL-MT3000) travel router', maker: 'GL.iNet', price: '$98.99', why: 'Pocket Wi-Fi 6 router on OpenWrt with WireGuard and OpenVPN built in. Puts your own network between you and the hotel’s.', url: 'https://store-us.gl-inet.com/products/beryl-ax-gl-mt3000-pocket-sized-wi-fi-6-wireless-travel-gigabit-router' },
  { n: 9, category: 'Isolation', name: 'Faraday Bag for Laptops', maker: 'Mission Darkness', price: '~$90–130', why: 'Two layers of shielding fabric with paired seams. Blocks Wi-Fi, Bluetooth, cell, GPS, RFID and NFC on a laptop you are not using.', url: 'https://mosequipment.com/collections/tablet-and-laptop-faraday-bags' },
  { n: 10, category: 'Isolation', name: 'Window Faraday Bag for Phones', maker: 'Mission Darkness', price: '~$52', why: 'Phone-size shielding pouch with a window so you can confirm the signal is cut. Passive shielding, not a jammer.', url: 'https://mosequipment.com/' },
  { n: 11, category: 'Isolation', name: 'USB-C Data Blocker (twin pack)', maker: 'PortaPow', price: '~$20', why: 'The data wires are physically removed, so a public port can only pass power. Matches the FCC’s charge-only advice.', url: 'https://www.newegg.com/p/23J-0062-00070' },
  { n: 12, category: 'Isolation', name: 'USB-C charging cable with data blocker', maker: 'PortaPow', price: 'Quote', why: 'A charge-only cable for people who will lose a small adapter. Power passes, data does not.', url: 'https://www.newegg.com/portapow-150-usb-black/p/181-02BC-00PM6' },
  { n: 13, category: 'Isolation', name: 'Nano Power Bank 10,000 mAh (30W)', maker: 'Anker', price: '~$30–50', why: 'Your own battery means you never need a public charging station. Built-in USB-C cable, 24-month warranty.', url: 'https://www.anker.com/products/a1259-built-in-cable-power-bank-10000mah' },
  { n: 14, category: 'Isolation', name: 'Tails live USB (free, open source)', maker: 'The Tails Project', price: 'Free', why: 'Boots from a USB stick, runs from memory and leaves nothing on the host computer. Needs an 8 GB+ stick and 3 GB of RAM.', url: 'https://tails.net/' },
];
