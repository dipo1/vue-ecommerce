<script setup lang="ts">
import {computed} from 'vue';
import AddToBasket from '../components/AddToBasket.vue';
import ProductArt from '../components/ProductArt.vue';
import ProductGrid from '../components/ProductGrid.vue';
import ProductPrice from '../components/ProductPrice.vue';
import {findCategory, findProduct, getRelated} from '../data/catalogue';

const {id} = defineProps<{id: string}>();
const product = computed(() => findProduct(id)!);
const category = computed(() => findCategory(product.value.category)!);
</script>

<template>
    <nav aria-label="Breadcrumb">
        <RouterLink :to="{name: 'products'}">Products</RouterLink> &gt; <RouterLink :to="{name: 'products', query: {category: category.id}}">{{ category.name }}</RouterLink>
    </nav>
    <article class="card">
        <div class="picture"><ProductArt :product="product" /></div>
        <div>
            <h1>{{ product.name }}</h1>
            <p class="rating">★ {{ product.rating.toFixed(1) }} out of 5</p>
            <ProductPrice :product="product" class="price" />
            <p>{{ product.description }}</p>
            <AddToBasket :key="product.id" :product="product" />
            <table>
                <tbody>
                    <tr v-for="(value, name) in product.details" :key="name"><th scope="row">{{ name }}</th><td>{{ value }}</td></tr>
                </tbody>
            </table>
        </div>
    </article>
    <section>
        <h2>More in {{ category.name }}</h2>
        <div class="card"><ProductGrid :products="getRelated(product)" /></div>
    </section>
</template>

<style scoped>
nav {
    margin-bottom: 16px;
}

article {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
    gap: 40px;
    padding: 28px;
}

.picture {
    display: grid;
    padding: 24px;
    background: var(--page);
}

h1 {
    margin: 0;
    font-size: 30px;
    line-height: 1.15;
}

.rating {
    margin: 4px 0 12px;
    color: var(--muted);
}

.price {
    font-size: 24px;
}

table {
    width: 100%;
    margin-top: 16px;
    border-collapse: collapse;
}

th,
td {
    padding: 8px 0;
    border-top: 1px solid var(--line);
    text-align: left;
}

th {
    width: 40%;
    font-weight: 400;
    color: var(--muted);
}

h2 {
    margin: 32px 0 12px;
    font-size: 20px;
}
</style>
