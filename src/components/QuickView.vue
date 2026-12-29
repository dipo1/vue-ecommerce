<script setup lang="ts">
import {onMounted, useTemplateRef} from 'vue';
import type {Product} from '../data/catalogue';
import AddToBasket from './AddToBasket.vue';
import ProductArt from './ProductArt.vue';
import ProductPrice from './ProductPrice.vue';

defineProps<{product: Product}>();
const emit = defineEmits<{close: []}>();
const dialog = useTemplateRef('dialog');

onMounted(() => dialog.value?.showModal());

function closeOutside(e: MouseEvent): void {
    // The padding is on the content, so only the backdrop has the dialog itself as its target.
    if (e.target === dialog.value) {
        emit('close');
    }
}
</script>

<template>
    <dialog ref="dialog" aria-labelledby="quick-view-name" @close="emit('close')" @click="closeOutside">
        <div class="content">
            <ProductArt :product="product" />
            <div>
                <h2 id="quick-view-name">{{ product.name }}</h2>
                <ProductPrice :product="product" />
                <p>{{ product.description }}</p>
                <AddToBasket :product="product" />
                <RouterLink :to="{name: 'product', params: {id: product.id}}">All details</RouterLink>
            </div>
            <button type="button" class="close" aria-label="Close" @click="emit('close')">x</button>
        </div>
    </dialog>
</template>

<style scoped>
dialog {
    width: min(760px, calc(100% - 32px));
    padding: 0;
    border: 0;
    border-radius: 4px;
}

dialog::backdrop {
    background: rgb(0 0 0 / 55%);
}

.content {
    position: relative;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    align-items: center;
    gap: 24px;
    padding: 32px;
}

h2 {
    margin: 0 32px 4px 0;
}

.close {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 40px;
    height: 40px;
    border: 0;
    font-size: 26px;
    background: none;
}
</style>
