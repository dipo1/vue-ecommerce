<script setup lang="ts">
import {computed} from 'vue';
import {formatPrice} from '../money';
import {useOrders} from '../stores/orders';

const {number} = defineProps<{number: string}>();
const orders = useOrders();
const order = computed(() => orders.find(number));
</script>

<template>
    <div class="card">
        <template v-if="order">
            <h1>Thank you, {{ order.name }}</h1>
            <p>Order <strong>{{ order.number }}</strong> is confirmed. In a real shop, the receipt would now be on its way to {{ order.email }}.</p>
            <ul>
                <li v-for="line in order.lines" :key="line.name"><span>{{ line.quantity }} x {{ line.name }}</span><span>{{ formatPrice(line.price) }}</span></li>
                <li><strong>Total with delivery</strong><strong>{{ formatPrice(order.total) }}</strong></li>
            </ul>
        </template>
        <template v-else>
            <h1>This order is gone</h1>
            <p>Orders in this demonstration last until the page is reloaded.</p>
        </template>
        <RouterLink :to="{name: 'products'}" class="button">Continue shopping</RouterLink>
    </div>
</template>

<style scoped>
.card {
    max-width: 640px;
    margin: 0 auto;
    padding: 32px;
}

ul {
    padding: 0;
    list-style: none;
}

li {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-top: 1px solid var(--line);
}
</style>
