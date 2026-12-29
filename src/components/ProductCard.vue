<script setup lang="ts">
import type {Product} from '../data/catalogue';
import ProductArt from './ProductArt.vue';
import ProductPrice from './ProductPrice.vue';

defineProps<{product: Product; isWide?: boolean}>();
defineEmits<{view: [product: Product]}>();
</script>

<template>
    <article :class="{wide: isWide}">
        <div class="picture">
            <ProductArt :product="product" />
            <button type="button" :aria-label="`Quick view: ${product.name}`" @click="$emit('view', product)">Quick view</button>
        </div>
        <div>
            <h3><RouterLink :to="{name: 'product', params: {id: product.id}}">{{ product.name }}</RouterLink></h3>
            <p v-if="isWide">{{ product.description }}</p>
            <ProductPrice :product="product" />
            <p class="facts">★ {{ product.rating.toFixed(1) }} - {{ product.stock === 0 ? 'Sold out' : product.stock < 10 ? `Only ${product.stock} left` : 'In stock' }}</p>
        </div>
    </article>
</template>

<style scoped>
article {
    padding: 20px;
    background: #fff;
}

.wide {
    display: grid;
    grid-template-columns: minmax(120px, 240px) minmax(0, 1fr);
    gap: 24px;
}

.picture {
    position: relative;
    aspect-ratio: 5 / 4;
    padding: 12px;
    background: var(--page);
}

.picture button {
    position: absolute;
    inset: auto 0 0;
    padding: 6px;
    border: 0;
    background: #dcdcdc;
    opacity: 0;
    transition: opacity .15s;
}

article:hover .picture button,
.picture button:focus-visible {
    opacity: 1;
}

h3 {
    margin: 12px 0 4px;
    font-size: 15px;
}

.wide h3 {
    margin-top: 0;
    font-size: 18px;
}

h3 a {
    text-decoration: none;
}

h3 a:hover {
    text-decoration: underline;
}

p {
    margin: 4px 0;
}

.facts {
    font-size: 14px;
    color: var(--muted);
}

@media (hover: none) {
    .picture button {
        opacity: 1;
    }
}
</style>
