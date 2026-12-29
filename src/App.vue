<script setup lang="ts">
import ShopFooter from './components/ShopFooter.vue';
import ShopHeader from './components/ShopHeader.vue';
</script>

<template>
    <ShopHeader />
    <main>
        <RouterView />
    </main>
    <ShopFooter />
</template>
