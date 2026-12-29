<script setup lang="ts">
const quantity = defineModel<number>({required: true});
const {max, label} = defineProps<{max: number; label: string}>();

function change(e: Event): void {
    const input = e.target as HTMLInputElement;
    quantity.value = Math.min(Math.max(Math.trunc(Number(input.value)) || 1, 1), max);
    // The model may not have changed, in which case the field would keep what was typed.
    input.value = String(quantity.value);
}
</script>

<template>
    <div class="quantity">
        <button type="button" :disabled="quantity <= 1" aria-label="One less" @click="quantity--">-</button>
        <input type="number" :value="quantity" min="1" :max="max" :aria-label="label" @change="change">
        <button type="button" :disabled="quantity >= max" aria-label="One more" @click="quantity++">+</button>
    </div>
</template>

<style scoped>
.quantity {
    display: inline-flex;
    border: 1px solid var(--line);
}

button {
    width: 40px;
    height: 42px;
    border: 0;
    font-size: 20px;
    background: var(--page);
}

input {
    width: 52px;
    border: 0;
    text-align: center;
    appearance: textfield;
}
</style>
