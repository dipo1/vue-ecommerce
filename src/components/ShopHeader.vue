<script setup lang="ts">
import {ref, watch} from 'vue';
import {useRoute, useRouter} from 'vue-router';
import {categories} from '../data/catalogue';
import {useBasket} from '../stores/basket';

const route = useRoute();
const router = useRouter();
const basket = useBasket();
const term = ref('');
const category = ref('');

watch(() => route.query, (query) => {
    term.value = String(query.term ?? '');
    category.value = String(query.category ?? '');
}, {immediate: true});

function search(): void {
    router.push({name: 'products', query: {...(term.value.trim() && {term: term.value.trim()}), ...(category.value && {category: category.value})}});
}

function choose(id: string): void {
    category.value = id;
    // On the products page the tabs filter at once. Elsewhere they only narrow the search to come.
    if (route.name === 'products') {
        search();
    }
}
</script>

<template>
    <header class="shop-header">
        <RouterLink to="/" class="logo">Filament</RouterLink>
        <form role="search" @submit.prevent="search">
            <div class="tabs" role="group" aria-label="Search in">
                <button type="button" :aria-pressed="category === ''" @click="choose('')">Everything</button>
                <button v-for="{id, name} in categories" :key="id" type="button" :aria-pressed="category === id" @click="choose(id)">{{ name }}</button>
            </div>
            <div class="field">
                <input v-model="term" type="search" placeholder="Enter a keyword to search products" aria-label="Search products">
                <button type="submit">Search</button>
            </div>
        </form>
        <RouterLink :to="{name: 'basket'}" class="basket-link">
            <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M2 4h3l2.500 11h11L21 7H6M9 20a1 1 0 1 0 0-.01M17 20a1 1 0 1 0 0-.01" /></svg>
            Basket <span class="count" aria-live="polite">{{ basket.count }}</span>
        </RouterLink>
    </header>
</template>

<style scoped>
.shop-header {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: end;
    gap: 16px 40px;
    padding: 16px max(24px, calc(50% - 616px)) 24px;
    background: #fff;
}

.logo {
    font-size: 32px;
    font-weight: 800;
    line-height: 52px;
    letter-spacing: -.04em;
    text-decoration: none;
    color: var(--accent);
}

.tabs {
    display: flex;
    gap: 4px;
    overflow-x: auto;
}

.tabs button {
    position: relative;
    flex: none;
    padding: 8px 12px 14px;
    border: 0;
    font-size: 13px;
    font-weight: 600;
    background: none;
}

.tabs [aria-pressed="true"] {
    color: var(--accent);
}

.tabs [aria-pressed="true"]::after {
    content: '';
    position: absolute;
    bottom: -7px;
    left: calc(50% - 7px);
    width: 12px;
    height: 12px;
    border: solid var(--accent);
    border-width: 2px 0 0 2px;
    background: #fff;
    transform: rotate(45deg);
}

.field {
    display: flex;
    border: 2px solid var(--accent);
}

.field input {
    flex: 1;
    min-width: 0;
    height: 48px;
    padding: 0 20px;
    border: 0;
}

.field button {
    padding: 0 28px;
    border: 0;
    color: #fff;
    background: var(--accent);
}

.basket-link {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 52px;
    text-decoration: none;
}

.basket-link svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.count {
    min-width: 24px;
    border-radius: 12px;
    font-weight: 700;
    text-align: center;
    color: #fff;
    background: var(--ink);
}

@media (max-width: 800px) {
    .shop-header {
        grid-template-columns: 1fr auto;
        padding: 8px 16px 16px;
    }

    form {
        grid-row: 2;
        grid-column: 1 / -1;
        min-width: 0;
    }

    .field button {
        padding: 0 16px;
    }
}
</style>
