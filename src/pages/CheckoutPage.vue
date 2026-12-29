<script setup lang="ts">
import {reactive, ref} from 'vue';
import {useRouter} from 'vue-router';
import BasketTotals from '../components/BasketTotals.vue';
import {useBasket} from '../stores/basket';
import {useOrders} from '../stores/orders';

const basket = useBasket();
const orders = useOrders();
const router = useRouter();
const customer = reactive({name: '', email: '', address: '', city: ''});
const isPlaced = ref(false);
const errors = ref<Partial<Record<keyof typeof customer, string>>>({});

const fields = [
    {id: 'name', label: 'Full name', type: 'text', autocomplete: 'name'},
    {id: 'email', label: 'Email', type: 'email', autocomplete: 'email'},
    {id: 'address', label: 'Address', type: 'text', autocomplete: 'street-address'},
    {id: 'city', label: 'City', type: 'text', autocomplete: 'address-level2'}
] as const;

function check(): boolean {
    errors.value = {};
    for (const {id, label} of fields) {
        if (customer[id].trim() === '') {
            errors.value[id] = `${label} is missing.`;
        }
    }
    if (!errors.value.email && !/^\S+@\S+\.\S+$/.test(customer.email.trim())) {
        errors.value.email = 'This does not look like an email address.';
    }
    return Object.keys(errors.value).length === 0;
}

function submit(e: Event): void {
    if (check()) {
        // The basket is empty from here on, and the next page may still have to load.
        isPlaced.value = true;
        const {number} = orders.place({name: customer.name.trim(), email: customer.email.trim()});
        router.replace({name: 'order', params: {number}});
        return;
    }
    const first = fields.find(({id}) => errors.value[id])!;
    ((e.target as HTMLFormElement).elements.namedItem(first.id) as HTMLInputElement).focus();
}
</script>

<template>
    <h1>Checkout</h1>
    <p v-if="isPlaced" role="status">Placing your order...</p>
    <p v-else-if="basket.count === 0" class="card notice">There is nothing to check out. <RouterLink :to="{name: 'products'}">Browse the products</RouterLink></p>
    <form v-else class="with-summary" novalidate @submit.prevent="submit">
        <fieldset class="card">
            <legend class="hidden">Delivery</legend>
            <div v-for="{id, label, type, autocomplete} in fields" :key="id">
                <label :for="id">{{ label }}</label>
                <input :id="id" v-model="customer[id]" :name="id" :type="type" :autocomplete="autocomplete" :aria-invalid="Boolean(errors[id])" :aria-describedby="`${id}-error`">
                <p :id="`${id}-error`">{{ errors[id] }}</p>
            </div>
        </fieldset>
        <aside class="card summary">
            <BasketTotals />
            <p>This is a demonstration: no payment is taken, and what you type stays on this page.</p>
            <button type="submit" class="primary">Place order</button>
        </aside>
    </form>
</template>

<style scoped>
.notice,
fieldset {
    margin: 0;
    padding: 24px;
}

fieldset {
    border: 0;
}

label {
    display: block;
    font-weight: 600;
}

input {
    width: 100%;
    height: 44px;
    padding: 0 12px;
    border: 1px solid #8b8b8b;
}

[aria-invalid="true"] {
    border-color: var(--accent);
}

fieldset p {
    min-height: 1.5em;
    margin: 2px 0 8px;
    color: var(--accent);
}
</style>
