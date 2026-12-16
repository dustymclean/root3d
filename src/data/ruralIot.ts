// Rural IoT Network Tools — category copy and the buy-it-for-life product board.
// Prices are street prices checked Dec 16, 2026 and change often; confirm before quoting.
// Regulatory lines cite 47 CFR 15.247 (eCFR, U.S. Government). Product specs come from each maker's own documentation.

export const ruralIot = {
  title: 'Rural IoT Network Tools',
  headline: 'Affordable long-range routers & nodes',
  tagline: 'Empowering rural communities with mesh networking hardware and offline-ready IoT data collectors.',
  intro: [
    'When the cell signal drops out past the county road, your farm, crew and family still need to talk. These tools build a network you own: small radios that pass text messages, GPS positions and sensor readings from node to node across miles, with no tower, no data plan and no monthly bill.',
    'Meshtastic and LoRa radios sold in the U.S. run license-free in the 902–928 MHz band under FCC Part 15 (47 CFR 15.247). We design the network, pick gear that is built to live outside for years, install it, and teach your people to keep it running.',
  ],
  source: { label: '47 CFR 15.247 (eCFR)', url: 'https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-15/subpart-C/subject-group-ECFR2f2e5828339709e/section-15.247' },
};

export type IotCategory = { slug: string; title: string; blurb: string; detail: string; includes: string[] };

export const iotCategories: IotCategory[] = [
  {
    slug: 'nodes',
    title: 'LoRa & Meshtastic Nodes',
    blurb: 'Handhelds, trackers, solar repeaters and long-range routers.',
    detail:
      'Nodes are the radios. A solar repeater on a barn or pole relays everyone else; card trackers ride in a pocket or on a tractor; Wi-Fi HaLow routers carry real internet traffic to a shop or field camera a kilometer out. Everything here is pre-flashed, runs open-source firmware, and can be re-flashed instead of thrown away.',
    includes: ['Solar repeaters (IP67)', 'Card trackers', 'Wi-Fi HaLow routers and bridges'],
  },
  {
    slug: 'antennas',
    title: 'High-Gain Antennas',
    blurb: 'Fiberglass omni antennas, low-loss cable and lightning protection.',
    detail:
      'The antenna and its height do more for range than the radio does. We stock fiberglass base-station antennas with N-type connectors, low-loss coax, and inline lightning arrestors for every outdoor mast. Federal rules require lowering transmit power when antenna gain goes above 6 dBi (47 CFR 15.247(b)(4)), so we set power to match the antenna on every install.',
    includes: ['5.8 dBi and 10 dBi fiberglass omnis', 'Low-loss coax kits', 'N-type lightning arrestors'],
  },
  {
    slug: 'power',
    title: 'Batteries & Solar Cells',
    blurb: 'LiFePO4 batteries, MPPT charge controllers and panels.',
    detail:
      'A node is only as good as its power. We build around lithium iron phosphate (LiFePO4) batteries and sealed MPPT solar controllers with long warranties, so a repeater keeps running through cloudy weeks and doesn’t need a new battery every couple of years.',
    includes: ['12V LiFePO4 batteries', 'MPPT solar controllers', 'Mono-crystalline panels'],
  },
];

export const bifl = {
  title: 'Buy-it-for-life materials',
  intro: 'We only carry gear that can sit on a pole through a Mississippi summer and a hard freeze, and that you can fix instead of replace.',
  points: [
    { title: 'Sealed enclosures', text: 'IP67- or IP65-rated housings and connectors, flame-retardant UL94 V-0 plastic where the maker publishes it.' },
    { title: 'Fiberglass, copper and aluminum', text: 'Base antennas use fiberglass radomes over copper and aluminum elements, rated by the maker for -40°C to 80°C and 60 m/s wind.' },
    { title: 'LiFePO4 chemistry', text: 'Lithium iron phosphate batteries with 10-year or longer manufacturer warranties instead of lead-acid you replace every few years.' },
    { title: 'Standard connectors', text: 'N-type, SMA and USB-C. No proprietary plugs, so cables and antennas swap between brands.' },
    { title: 'Open-source firmware', text: 'Meshtastic firmware is open source. No subscription, no account lock-in, and a radio can be re-flashed for years.' },
    { title: 'Low-power chips for solar', text: 'Meshtastic recommends nRF52-based radios for solar and handheld use because they draw less power than ESP32 boards.' },
  ],
};

export type BoardItem = {
  n: number;
  category: 'Nodes' | 'Routers' | 'Antennas' | 'Power';
  name: string;
  maker: string;
  price: string;
  why: string;
  url: string;
};

export const productBoard: BoardItem[] = [
  { n: 1, category: 'Nodes', name: 'WisMesh Repeater Mini V2 1W (RAK10729)', maker: 'RAKwireless', price: '~$100', why: 'Solar repeater in an IP67 box, 30 dBm transmit, 3,200 mAh battery built in. Pole or wall mount.', url: 'https://store.rakwireless.com/products/wismesh-repeater-mini-v2' },
  { n: 2, category: 'Nodes', name: 'WisMesh Repeater + Solar Battery system', maker: 'RAKwireless', price: '~$310', why: 'Backbone repeater with IP67 5,200 mAh battery pack and 10.5-inch mono panel. Takes 5–16V DC.', url: 'https://store.rakwireless.com/products/wismesh-repeater' },
  { n: 3, category: 'Nodes', name: 'SenseCAP Solar Node P1-Pro', maker: 'Seeed Studio', price: '~$130', why: 'Solar node for long-term outdoor use with four replaceable 18650 cells and GPS.', url: 'https://meshtastic.org/docs/hardware/devices/seeed-studio/sensecap/solar-node/' },
  { n: 4, category: 'Nodes', name: 'SenseCAP Card Tracker T1000-E', maker: 'Seeed Studio', price: '~$40–51', why: 'Credit-card-size IP65 GPS tracker, 32 g, 700 mAh. For people, tractors and gear.', url: 'https://meshtastic.org/docs/hardware/devices/seeed-studio/sensecap' },
  { n: 5, category: 'Nodes', name: 'WisMesh TAP', maker: 'RAKwireless', price: 'Quote', why: 'IP65 outdoor handheld with its own screen and keyboard. Messages without a phone.', url: 'https://store.rakwireless.com/' },
  { n: 6, category: 'Routers', name: 'HaLowLink 2 Wi-Fi HaLow router', maker: 'GL.iNet', price: '~$130', why: 'Sub-1 GHz Wi-Fi router, up to 1 km range and up to 1,000 IoT devices.', url: 'https://www.gl-inet.com/en-us/products/halowlink2' },
  { n: 7, category: 'Routers', name: 'HT-H7608 V2 Wi-Fi HaLow router', maker: 'Heltec Automation', price: '~$69–138', why: 'Wall-mount HaLow gateway with Wi-Fi and Ethernet for shops and field cameras.', url: 'https://heltec.org/' },
  { n: 8, category: 'Routers', name: 'HaLow wireless bridge (AP + STA pair)', maker: 'Heltec Automation', price: '~$249', why: 'Point-to-point link that replaces an Ethernet run between buildings.', url: 'https://heltec.org/' },
  { n: 9, category: 'Antennas', name: '5.8 dBi 915 MHz fiberglass omni kit', maker: 'Rokland', price: '~$50', why: 'Weatherproof 31-inch fiberglass antenna, N-type, U-bolts and low-loss cable included.', url: 'https://store.rokland.com/collections/all/products/meshtastic-compatible-6-dbi-n-female-omni-outdoor-915-mhz-antenna-kit-with-6-10-or-15-cable-choice' },
  { n: 10, category: 'Antennas', name: 'AOA-915-10ACM 10 dBi omni', maker: 'ALFA Network', price: 'Quote', why: '1.6 m fiberglass radome, -40°C to 80°C, 60 m/s wind. Needs reduced transmit power under 47 CFR 15.247(b)(4).', url: 'https://store.rokland.com/collections/featured-items/products/alfa-network-aoa-915-10acm-10-dbi-n-male-omni-outdoor-lora-meshtastic-antenna' },
  { n: 11, category: 'Antennas', name: 'Lightning Arrestor 2 for LoRa', maker: 'RAKwireless', price: '~$32', why: 'IP67, two-stage, 10 kA rated, 800–960 MHz. One on every outdoor N-type feed.', url: 'https://docs.rakwireless.com/product-categories/accessories/lora-spd/overview/' },
  { n: 12, category: 'Power', name: '100Ah 12V LiFePO4 battery (BB10012)', maker: 'Battle Born Batteries', price: '~$799', why: 'Assembled in Reno, Nevada with a 10-year warranty. Runs a repeater site for weeks.', url: 'https://battlebornbatteries.com/product/12v-lifepo4-battery/' },
  { n: 13, category: 'Power', name: '12V 100Ah LiFePO4 battery', maker: 'Dakota Lithium', price: 'Quote', why: '11-year warranty and LiFePO4 charger included. Second source to Battle Born.', url: 'https://dakotalithium.com/' },
  { n: 14, category: 'Power', name: 'SmartSolar MPPT 75/15', maker: 'Victron Energy', price: '~$67–93', why: 'Resin-sealed electronics, Bluetooth monitoring, 5-year warranty, auto 12/24V.', url: 'https://www.victronenergy.com/' },
];
