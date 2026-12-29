<script setup lang="ts">
import {categories} from '../data/catalogue';
</script>

<template>
    <footer>
        <nav aria-label="Categories">
            <RouterLink v-for="{id, name} in categories" :key="id" :to="{name: 'products', query: {category: id}}">{{ name }}</RouterLink>
        </nav>
        <p>Filament is a demonstration. Nothing here is for sale, and no payment is taken.</p>
    </footer>
</template>

<style scoped>
footer {
    margin-top: 48px;
    padding: 32px max(24px, calc(50% - 616px));
    color: #d6d6d6;
    background: var(--ink);
}

nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
}

a {
    color: #fff;
}
</style>
