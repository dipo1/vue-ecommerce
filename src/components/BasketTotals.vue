<script setup lang="ts">
import {formatPrice} from '../money';
import {useBasket} from '../stores/basket';

const basket = useBasket();
</script>

<template>
    <dl>
        <dt>Products</dt><dd>{{ formatPrice(basket.subtotal) }}</dd>
        <dt>Delivery</dt><dd>{{ basket.delivery === 0 ? 'Free' : formatPrice(basket.delivery) }}</dd>
        <dt class="total">Total</dt><dd class="total">{{ formatPrice(basket.total) }}</dd>
    </dl>
    <p v-if="basket.missingForFreeDelivery > 0">{{ formatPrice(basket.missingForFreeDelivery) }} more and delivery is free.</p>
</template>

<style scoped>
dl {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 8px;
    margin: 0;
}

dd {
    margin: 0;
    text-align: right;
}

.total {
    padding-top: 8px;
    border-top: 1px solid var(--line);
    font-size: 20px;
    font-weight: 700;
}

p {
    color: var(--muted);
}
</style>
