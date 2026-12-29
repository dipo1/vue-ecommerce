<script setup lang="ts">
import {ref} from 'vue';
import type {Product} from '../data/catalogue';
import ProductCard from './ProductCard.vue';
import QuickView from './QuickView.vue';

defineProps<{products: Product[]; isList?: boolean}>();
const viewed = ref<Product | null>(null);
</script>

<template>
    <div class="grid" :class="{list: isList}">
        <ProductCard v-for="product in products" :key="product.id" :product="product" :is-wide="isList" @view="viewed = $event" />
    </div>
    <QuickView v-if="viewed" :product="viewed" @close="viewed = null" />
</template>

<style scoped>
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 1px;
}

.grid :deep(article) {
    outline: 1px solid var(--line);
}

.list {
    grid-template-columns: minmax(0, 1fr);
}

@media (max-width: 520px) {
    .grid:not(.list) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .grid :deep(article) {
        padding: 12px;
    }
}
</style>
