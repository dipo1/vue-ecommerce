<script setup lang="ts">
import ProductArt from '../components/ProductArt.vue';
import ProductPrice from '../components/ProductPrice.vue';
import {categories, findProduct, products} from '../data/catalogue';

const hero = findProduct('dome-pendant')!;
const offer = findProduct('cordless-drill')!;
const sections = categories.map((category) => ({...category, products: products.filter((product) => product.category === category.id).slice(0, 6)}));
</script>

<template>
    <div class="intro card">
        <nav aria-label="Categories">
            <h2>Categories</h2>
            <RouterLink v-for="{id, name} in categories" :key="id" :to="{name: 'products', query: {category: id}}">{{ name }}</RouterLink>
            <RouterLink :to="{name: 'products'}">All products</RouterLink>
        </nav>
        <section class="hero">
            <div>
                <h1>Good light, honest wiring</h1>
                <p>Everything electrical for the house and the workshop.</p>
                <RouterLink :to="{name: 'products', query: {category: 'lighting'}}" class="button">Shop lamps</RouterLink>
            </div>
            <ProductArt :product="hero" />
        </section>
        <section class="offer">
            <h2>{{ offer.name }}</h2>
            <ProductPrice :product="offer" />
            <ProductArt :product="offer" />
            <RouterLink :to="{name: 'product', params: {id: offer.id}}" class="button">See the offer</RouterLink>
        </section>
    </div>
    <section v-for="section in sections" :key="section.id" class="card shelf">
        <header :class="section.id">
            <h2>{{ section.name }}</h2>
            <p>{{ section.pitch }}</p>
            <RouterLink :to="{name: 'products', query: {category: section.id}}" class="button">Shop now</RouterLink>
        </header>
        <RouterLink v-for="product in section.products" :key="product.id" :to="{name: 'product', params: {id: product.id}}" class="item">
            <strong>{{ product.name }}</strong>
            <ProductArt :product="product" />
        </RouterLink>
    </section>
</template>

<style scoped>
.intro {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr) 260px;
    gap: 24px;
    padding: 20px;
}

nav h2 {
    margin: 12px 0;
    font-size: 16px;
}

nav a {
    display: block;
    padding: 8px 0;
    text-decoration: none;
}

nav a:hover {
    color: var(--accent);
}

.hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    min-height: 380px;
    padding: 32px;
    color: #fff;
    background: #14463d;
}

.hero .art {
    align-self: start;
    margin-top: -32px;
    height: auto;
}

h1 {
    margin: 0 0 12px;
    font-size: clamp(30px, 3.6vw, 46px);
    line-height: 1.05;
    letter-spacing: -.02em;
    text-wrap: balance;
}

.offer {
    display: flex;
    flex-direction: column;
    padding: 20px;
    background: #e3eeee;
}

.offer h2 {
    margin: 0;
    font-size: 20px;
}

.offer .art {
    flex: 1;
    min-height: 0;
}

.offer .button {
    align-self: start;
}

.shelf {
    display: grid;
    grid-template-columns: 260px repeat(3, minmax(0, 1fr));
    margin-top: 28px;
}

.shelf header {
    grid-row: span 2;
    padding: 20px;
}

.shelf h2 {
    margin: 0;
    font-size: 22px;
}

.lighting {
    background: #f9ecd2;
}

.power {
    background: #dfe8f4;
}

.wiring {
    background: #f3dfda;
}

.tools {
    background: #dcecea;
}

.item {
    padding: 14px;
    border: solid var(--line);
    border-width: 0 0 1px 1px;
    font-size: 14px;
    text-decoration: none;
}

.item:hover strong {
    color: var(--accent);
}

.item .art {
    height: 130px;
    margin-top: 8px;
}

@media (max-width: 1040px) {
    .intro {
        grid-template-columns: minmax(0, 1fr) 240px;
    }

    nav {
        display: none;
    }
}

@media (max-width: 760px) {
    .intro {
        grid-template-columns: minmax(0, 1fr);
        padding: 0;
        gap: 0;
    }

    .hero {
        min-height: 260px;
        padding: 24px;
    }

    .offer .art {
        flex: none;
        height: 160px;
    }

    .shelf {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .shelf header {
        grid-row: auto;
        grid-column: 1 / -1;
    }
}
</style>
