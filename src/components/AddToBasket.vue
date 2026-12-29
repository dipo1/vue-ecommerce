<script setup lang="ts">
import {computed, ref} from 'vue';
import type {Product} from '../data/catalogue';
import {useBasket} from '../stores/basket';
import QuantityField from './QuantityField.vue';

const {product} = defineProps<{product: Product}>();
const basket = useBasket();
const quantity = ref(1);
const available = computed(() => product.stock - basket.quantityOf(product.id));

function add(): void {
    basket.add(product.id, quantity.value);
    quantity.value = 1;
}
</script>

<template>
    <p v-if="product.stock === 0"><strong>Sold out.</strong></p>
    <form v-else @submit.prevent="add">
        <QuantityField v-if="available > 0" v-model="quantity" :max="available" label="Quantity" />
        <button type="submit" class="primary" :disabled="available === 0">Add to basket</button>
        <p role="status">
            <template v-if="basket.quantityOf(product.id) > 0">
                {{ basket.quantityOf(product.id) }} in your <RouterLink :to="{name: 'basket'}">basket</RouterLink>{{ available === 0 ? ', which is all there is' : '' }}
            </template>
        </p>
    </form>
</template>

<style scoped>
form {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

p {
    flex-basis: 100%;
    min-height: 1.5em;
    margin: 0;
}
</style>
