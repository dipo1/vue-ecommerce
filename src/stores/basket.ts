import {defineStore} from 'pinia';
import {computed, ref, watch} from 'vue';
import {findProduct, type Product} from '../data/catalogue';

const KEY = 'vue-ecommerce.basket.v1';
const FREE_DELIVERY_FROM = 10000;
const DELIVERY = 790;

export interface BasketLine {
    product: Product;
    quantity: number;
}

/** Drop missing products and cap quantities at available stock. */
function load(): Map<string, number> {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]') as [string, number][];
        return new Map(saved.map(([id, quantity]) => [id, Math.min(quantity, findProduct(id)?.stock ?? 0)] as const).filter(([, quantity]) => quantity > 0));
    } catch {
        return new Map();
    }
}

export const useBasket = defineStore('basket', () => {
    const quantities = ref(load());

    const lines = computed<BasketLine[]>(() => [...quantities.value].map(([id, quantity]) => ({product: findProduct(id)!, quantity})));
    const count = computed(() => lines.value.reduce((total, line) => total + line.quantity, 0));
    const subtotal = computed(() => lines.value.reduce((total, line) => total + line.product.price * line.quantity, 0));
    const delivery = computed(() => subtotal.value === 0 || subtotal.value >= FREE_DELIVERY_FROM ? 0 : DELIVERY);
    const total = computed(() => subtotal.value + delivery.value);
    const missingForFreeDelivery = computed(() => Math.max(FREE_DELIVERY_FROM - subtotal.value, 0));

    function quantityOf(id: string): number {
        return quantities.value.get(id) ?? 0;
    }

    function setQuantity(id: string, quantity: number): void {
        const allowed = Math.min(Math.trunc(quantity) || 0, findProduct(id)?.stock ?? 0);
        if (allowed > 0) {
            quantities.value.set(id, allowed);
        } else {
            quantities.value.delete(id);
        }
    }

    function add(id: string, quantity = 1): void {
        setQuantity(id, quantityOf(id) + quantity);
    }

    function remove(id: string): void {
        quantities.value.delete(id);
    }

    function clear(): void {
        quantities.value.clear();
    }

    watch(quantities, (value) => localStorage.setItem(KEY, JSON.stringify([...value])), {deep: true, flush: 'sync'});

    return {lines, count, subtotal, delivery, total, missingForFreeDelivery, quantityOf, setQuantity, add, remove, clear};
});
