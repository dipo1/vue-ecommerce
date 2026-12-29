<script setup lang="ts">
import BasketTotals from '../components/BasketTotals.vue';
import ProductArt from '../components/ProductArt.vue';
import QuantityField from '../components/QuantityField.vue';
import {formatPrice} from '../money';
import {useBasket} from '../stores/basket';

const basket = useBasket();
</script>

<template>
    <h1>Basket</h1>
    <div v-if="basket.count === 0" class="card empty">
        <p>Your basket is empty.</p>
        <RouterLink :to="{name: 'products'}" class="button">Browse the products</RouterLink>
    </div>
    <div v-else class="with-summary">
        <ul class="card">
            <li v-for="{product, quantity} in basket.lines" :key="product.id">
                <div class="picture"><ProductArt :product="product" /></div>
                <div class="name">
                    <RouterLink :to="{name: 'product', params: {id: product.id}}">{{ product.name }}</RouterLink>
                    <p>{{ formatPrice(product.price) }} each</p>
                    <button type="button" :aria-label="`Remove ${product.name}`" @click="basket.remove(product.id)">Remove</button>
                </div>
                <QuantityField :model-value="quantity" :max="product.stock" :label="`Quantity of ${product.name}`" @update:model-value="basket.setQuantity(product.id, $event)" />
                <strong>{{ formatPrice(product.price * quantity) }}</strong>
            </li>
        </ul>
        <aside class="card summary">
            <BasketTotals />
            <RouterLink :to="{name: 'checkout'}" class="button">Checkout</RouterLink>
        </aside>
    </div>
</template>

<style scoped>
.empty {
    padding: 48px 24px;
    text-align: center;
}

ul {
    margin: 0;
    padding: 0 20px;
    list-style: none;
}

li {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr) auto 100px;
    align-items: center;
    gap: 16px;
    padding: 20px 0;
}

li + li {
    border-top: 1px solid var(--line);
}

li > strong {
    text-align: right;
}

.picture {
    height: 80px;
    padding: 6px;
    background: var(--page);
}

.name p {
    margin: 0;
    color: var(--muted);
}

.name button {
    padding: 4px 0;
    border: 0;
    text-decoration: underline;
    color: var(--accent);
    background: none;
}

@media (max-width: 620px) {
    li {
        grid-template-columns: 72px minmax(0, 1fr) auto;
    }

    .picture {
        grid-row: span 2;
    }

    .name {
        grid-column: 2 / -1;
    }
}
</style>
