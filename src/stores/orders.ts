import {defineStore} from 'pinia';
import {ref} from 'vue';
import {useBasket} from './basket';

export interface Order {
    number: string;
    name: string;
    email: string;
    lines: {name: string; quantity: number; price: number}[];
    total: number;
}

/** There is no server: an order lives until the page is closed. */
export const useOrders = defineStore('orders', () => {
    const orders = ref<Order[]>([]);

    function place(customer: {name: string; email: string}): Order {
        const basket = useBasket();
        if (basket.count === 0) {
            throw new Error('The basket is empty.');
        }
        const order: Order = {
            ...customer,
            number: `F-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
            lines: basket.lines.map(({product, quantity}) => ({name: product.name, quantity, price: product.price * quantity})),
            total: basket.total
        };
        orders.value.push(order);
        basket.clear();
        return order;
    }

    function find(number: string): Order | undefined {
        return orders.value.find((order) => order.number === number);
    }

    return {orders, place, find};
});
