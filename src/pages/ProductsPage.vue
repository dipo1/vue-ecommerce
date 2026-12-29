<script setup lang="ts">
import {computed, ref} from 'vue';
import {type LocationQueryRaw, useRoute, useRouter} from 'vue-router';
import ProductGrid from '../components/ProductGrid.vue';
import {categories, filterProducts, findCategory, type Sorting, sortings} from '../data/catalogue';

const PAGE_SIZE = 8;
const route = useRoute();
const router = useRouter();
const isList = ref(false);

// The address holds every filter, so that a search can be shared and the back button works.
const term = computed(() => String(route.query.term ?? ''));
const category = computed(() => String(route.query.category ?? ''));
const inStock = computed(() => route.query.stock === '1');
const sorting = computed<Sorting>(() => Object.hasOwn(sortings, String(route.query.sort)) ? route.query.sort as Sorting : 'featured');
const found = computed(() => filterProducts({term: term.value, category: category.value, sorting: sorting.value, inStock: inStock.value}));
const pageCount = computed(() => Math.max(Math.ceil(found.value.length / PAGE_SIZE), 1));
const page = computed(() => Math.min(Math.max(Math.trunc(Number(route.query.page)) || 1, 1), pageCount.value));
const shown = computed(() => found.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE));
const title = computed(() => findCategory(category.value)?.name ?? 'All products');

/** Any other change starts again at the first page. */
function change(changes: LocationQueryRaw): void {
    router.push({query: {...route.query, page: undefined, ...changes}});
}
</script>

<template>
    <div class="columns">
        <aside class="card">
            <h2>Categories</h2>
            <button type="button" :aria-pressed="category === ''" @click="change({category: undefined})">All products</button>
            <button v-for="{id, name} in categories" :key="id" type="button" :aria-pressed="category === id" @click="change({category: id})">{{ name }}</button>
            <h2>Availability</h2>
            <label><input type="checkbox" :checked="inStock" @change="change({stock: inStock ? undefined : '1'})"> In stock only</label>
        </aside>
        <section class="card">
            <header>
                <h1>{{ title }}</h1>
                <p role="status">{{ found.length }} {{ found.length === 1 ? 'product' : 'products' }}<template v-if="term"> for "{{ term }}"</template></p>
                <label>Sort by
                    <select :value="sorting" @change="change({sort: ($event.target as HTMLSelectElement).value})">
                        <option v-for="(name, id) in sortings" :key="id" :value="id">{{ name }}</option>
                    </select>
                </label>
                <div class="views" role="group" aria-label="View">
                    <button type="button" :aria-pressed="!isList" @click="isList = false">Grid</button>
                    <button type="button" :aria-pressed="isList" @click="isList = true">List</button>
                </div>
            </header>
            <ProductGrid v-if="shown.length > 0" :products="shown" :is-list="isList" />
            <div v-else class="none">
                <p>Nothing matches. Try fewer words, or look in every category.</p>
                <RouterLink :to="{name: 'products'}" class="button">Clear the search</RouterLink>
            </div>
            <nav v-if="pageCount > 1" aria-label="Pages">
                <button type="button" :disabled="page === 1" @click="change({page: page - 1})">Previous</button>
                <span>{{ page }} of {{ pageCount }}</span>
                <button type="button" :disabled="page === pageCount" @click="change({page: page + 1})">Next</button>
            </nav>
        </section>
    </div>
</template>

<style scoped>
.columns {
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    align-items: start;
    gap: 28px;
}

aside {
    padding: 20px;
}

aside h2 {
    margin: 0 0 8px;
    font-size: 16px;
}

aside button {
    display: block;
    width: 100%;
    padding: 8px 0;
    border: 0;
    text-align: left;
    background: none;
}

aside button:hover,
aside [aria-pressed="true"] {
    color: var(--accent);
}

aside [aria-pressed="true"] {
    font-weight: 700;
}

aside h2:not(:first-child) {
    margin-top: 24px;
}

header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 20px;
    padding: 16px 20px;
    border-bottom: 1px solid var(--line);
}

h1 {
    margin: 0;
    font-size: 20px;
}

header p {
    flex: 1;
    margin: 0;
    color: var(--muted);
}

select {
    padding: 6px;
}

.views {
    display: flex;
}

.views button {
    padding: 6px 12px;
    border: 1px solid var(--line);
    background: #fff;
}

.views [aria-pressed="true"] {
    color: #fff;
    background: var(--ink);
}

nav {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    padding: 20px;
}

nav button {
    padding: 8px 16px;
    border: 1px solid var(--line);
    background: #fff;
}

.none {
    padding: 48px 24px;
    text-align: center;
}

@media (max-width: 860px) {
    .columns {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
    }

    aside {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 20px;
    }

    aside h2 {
        display: none;
    }

    aside button {
        width: auto;
    }

    aside label {
        padding: 8px 0;
    }
}
</style>
