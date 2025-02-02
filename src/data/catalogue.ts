export const categories = [
    {id: 'lighting', name: 'Lamps & Lighting', pitch: 'Light every corner'},
    {id: 'power', name: 'Power & Energy', pitch: 'Keep going when the grid does not'},
    {id: 'wiring', name: 'Wiring & Switches', pitch: 'Behind every good wall'},
    {id: 'tools', name: 'Tools & Testing', pitch: 'Measure twice, wire once'}
] as const;

export type CategoryId = (typeof categories)[number]['id'];
export type Art = 'bulb' | 'pendant' | 'desk' | 'lantern' | 'panel' | 'battery' | 'generator' | 'socket' | 'switch' | 'cable' | 'drill' | 'meter';

export interface Product {
    id: string;
    name: string;
    category: CategoryId;
    art: Art;
    color: string;
    /** In cents, so that totals never suffer from rounding. */
    price: number;
    oldPrice?: number;
    stock: number;
    rating: number;
    description: string;
    details: Record<string, string>;
}

export const products: Product[] = [
    {id: 'amber-filament-bulb', name: 'Amber Filament Bulb', category: 'lighting', art: 'bulb', color: '#f2a63b', price: 890, stock: 120, rating: 4.7, description: 'A warm, dimmable LED bulb with the long filaments of the originals and a tenth of their appetite.', details: {Power: '4 W', Fitting: 'E27', Light: '2200 K, 380 lm'}},
    {id: 'daylight-bulb', name: 'Daylight LED Bulb', category: 'lighting', art: 'bulb', color: '#a9cfe8', price: 650, stock: 200, rating: 4.4, description: 'Neutral light for kitchens, desks and anywhere colours matter.', details: {Power: '9 W', Fitting: 'E27', Light: '5000 K, 1050 lm'}},
    {id: 'dome-pendant', name: 'Dome Pendant Lamp', category: 'lighting', art: 'pendant', color: '#2f6f62', price: 6400, oldPrice: 7900, stock: 14, rating: 4.8, description: 'Spun steel with a white inside that throws the light down, where the table is.', details: {Diameter: '36 cm', Cord: '1.5 m', Fitting: 'E27'}},
    {id: 'brick-pendant', name: 'Workshop Pendant Lamp', category: 'lighting', art: 'pendant', color: '#b5492f', price: 5800, stock: 9, rating: 4.5, description: 'The enamelled shade of old factories, in a size that suits a kitchen.', details: {Diameter: '30 cm', Cord: '2 m', Fitting: 'E27'}},
    {id: 'reach-desk-lamp', name: 'Reach Desk Lamp', category: 'lighting', art: 'desk', color: '#33415c', price: 4900, stock: 32, rating: 4.6, description: 'Two joints and a heavy foot. It stays exactly where it is put.', details: {Reach: '62 cm', Fitting: 'E14', Weight: '1.9 kg'}},
    {id: 'camp-lantern', name: 'Rechargeable Lantern', category: 'lighting', art: 'lantern', color: '#e0702e', price: 3600, stock: 41, rating: 4.3, description: 'Forty hours on low, eight on high, and a USB port to share some of it with a phone.', details: {Battery: '5200 mAh', Light: '20 to 600 lm', Rating: 'IP54'}},
    {id: 'solar-panel-120', name: 'Solar Panel 120 W', category: 'power', art: 'panel', color: '#1f4e8c', price: 13900, oldPrice: 15900, stock: 11, rating: 4.7, description: 'A monocrystalline panel in an aluminium frame, with its cables attached.', details: {Power: '120 W', Voltage: '18 V', Size: '120 x 54 cm'}},
    {id: 'solar-panel-200', name: 'Solar Panel 200 W', category: 'power', art: 'panel', color: '#28303f', price: 21500, stock: 6, rating: 4.8, description: 'Half-cut cells keep working when part of the panel is in the shade.', details: {Power: '200 W', Voltage: '20.4 V', Size: '148 x 67 cm'}},
    {id: 'home-battery', name: 'Home Battery 2 kWh', category: 'power', art: 'battery', color: '#3f8f5b', price: 84900, stock: 4, rating: 4.9, description: 'Runs a fridge, a router and some lamps through a night without power.', details: {Capacity: '2048 Wh', Output: '1800 W', Cycles: '4000'}},
    {id: 'pocket-battery', name: 'Pocket Power Station', category: 'power', art: 'battery', color: '#d08a1d', price: 24900, stock: 18, rating: 4.4, description: 'A mains socket that fits in a backpack.', details: {Capacity: '288 Wh', Output: '300 W', Weight: '3.4 kg'}},
    {id: 'site-generator', name: 'Site Generator 3 kVA', category: 'power', art: 'generator', color: '#e3b01c', price: 56900, oldPrice: 62900, stock: 5, rating: 4.2, description: 'An open-frame petrol generator that starts on the first pull.', details: {Output: '2.8 kW', Tank: '15 l', Runtime: '9 h at half load'}},
    {id: 'quiet-generator', name: 'Quiet Generator 2 kVA', category: 'power', art: 'generator', color: '#c0392b', price: 72900, stock: 0, rating: 4.6, description: 'An inverter generator as loud as a conversation, and safe for electronics.', details: {Output: '1.8 kW', Noise: '57 dB', Runtime: '6 h at half load'}},
    {id: 'double-socket', name: 'Double Wall Socket', category: 'wiring', art: 'socket', color: '#e9e4da', price: 1190, stock: 160, rating: 4.5, description: 'Two outlets in the space of one, with shutters against small fingers.', details: {Rating: '16 A', Terminals: 'Screwless', Finish: 'Matt white'}},
    {id: 'graphite-socket', name: 'Graphite Wall Socket', category: 'wiring', art: 'socket', color: '#4b4f57', price: 1490, stock: 85, rating: 4.6, description: 'The same mechanism behind a dark, soft-touch plate.', details: {Rating: '16 A', Terminals: 'Screwless', Finish: 'Graphite'}},
    {id: 'rocker-switch', name: 'Rocker Switch', category: 'wiring', art: 'switch', color: '#f0ece3', price: 790, stock: 210, rating: 4.3, description: 'A wide rocker with a quiet, definite click.', details: {Rating: '10 A', Ways: '2', Finish: 'Matt white'}},
    {id: 'brass-switch', name: 'Brass Switch', category: 'wiring', art: 'switch', color: '#c79a3e', price: 2900, stock: 27, rating: 4.8, description: 'A solid brass plate that gets better with fingerprints.', details: {Rating: '10 A', Ways: '2', Finish: 'Unlacquered brass'}},
    {id: 'red-cable', name: 'Copper Cable 2.5 mm^2, Red', category: 'wiring', art: 'cable', color: '#cf2f2f', price: 4200, stock: 60, rating: 4.7, description: 'A 50-metre coil of solid copper for socket circuits.', details: {Section: '2.5 mm^2', Length: '50 m', Rating: '24 A'}},
    {id: 'blue-cable', name: 'Copper Cable 1.5 mm^2, Blue', category: 'wiring', art: 'cable', color: '#2c67b8', price: 2900, stock: 74, rating: 4.7, description: 'A 50-metre coil of solid copper for lighting circuits.', details: {Section: '1.5 mm^2', Length: '50 m', Rating: '16 A'}},
    {id: 'cordless-drill', name: 'Cordless Drill 18 V', category: 'tools', art: 'drill', color: '#0f7c80', price: 11900, oldPrice: 13900, stock: 22, rating: 4.6, description: 'Drills masonry, drives screws, and comes with two batteries.', details: {Torque: '60 Nm', Chuck: '13 mm', Battery: '2 x 2 Ah'}},
    {id: 'compact-drill', name: 'Compact Drill 12 V', category: 'tools', art: 'drill', color: '#d9541e', price: 7900, stock: 35, rating: 4.4, description: 'Short enough for the inside of a cabinet.', details: {Torque: '30 Nm', Chuck: '10 mm', Battery: '2 x 1.5 Ah'}},
    {id: 'digital-multimeter', name: 'Digital Multimeter', category: 'tools', art: 'meter', color: '#e6b422', price: 3900, stock: 48, rating: 4.8, description: 'Voltage, current, resistance and continuity, with a screen that can be read in a dark cupboard.', details: {Counts: '6000', Safety: 'CAT III 600 V', Display: 'Backlit'}},
    {id: 'clamp-meter', name: 'Clamp Meter', category: 'tools', art: 'meter', color: '#bb2d3b', price: 5900, stock: 19, rating: 4.7, description: 'Reads the current in a cable without cutting it.', details: {Current: '400 A', Safety: 'CAT III 600 V', Jaw: '30 mm'}}
];

export function findProduct(id: string): Product | undefined {
    return products.find((product) => product.id === id);
}

export function findCategory(id: string) {
    return categories.find((category) => category.id === id);
}

export function getRelated(product: Product, count = 4): Product[] {
    return products.filter((candidate) => candidate.category === product.category && candidate.id !== product.id).slice(0, count);
}

export const sortings = {
    featured: 'Featured',
    cheapest: 'Lowest price',
    dearest: 'Highest price',
    rated: 'Best rated'
};

export type Sorting = keyof typeof sortings;

export interface Filters {
    term?: string;
    category?: string;
    sorting?: Sorting;
    inStock?: boolean;
}

/** Every word has to be found somewhere in the product. */
export function filterProducts({term = '', category = '', sorting = 'featured', inStock = false}: Filters): Product[] {
    const words = term.toLowerCase().split(/\s+/).filter(Boolean);
    const found = products.filter((product) => {
        const text = [product.name, product.description, ...Object.values(product.details)].join(' ').toLowerCase();
        return (!category || product.category === category) && (!inStock || product.stock > 0) && words.every((word) => text.includes(word));
    });
    const orders: Record<Sorting, (first: Product, second: Product) => number> = {
        featured: () => 0,
        cheapest: (first, second) => first.price - second.price,
        dearest: (first, second) => second.price - first.price,
        rated: (first, second) => second.rating - first.rating
    };
    return found.sort(orders[sorting]);
}
