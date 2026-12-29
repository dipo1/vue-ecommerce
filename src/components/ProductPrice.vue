<script setup lang="ts">
import type {Product} from '../data/catalogue';
import {formatPrice} from '../money';

defineProps<{product: Product}>();
</script>

<template>
    <span class="price">
        <strong>{{ formatPrice(product.price) }}</strong>
        <template v-if="product.oldPrice">{{ ' ' }}<span class="hidden">instead of</span> <s>{{ formatPrice(product.oldPrice) }}</s></template>
    </span>
</template>

<style scoped>
strong {
    color: var(--accent);
}

s {
    color: var(--muted);
}
</style>
