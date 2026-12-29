<template>
    <div class="card">
        <h1>There is nothing here</h1>
        <p>The page may have moved, or the product is no longer sold.</p>
        <RouterLink :to="{name: 'products'}" class="button">Browse the products</RouterLink>
    </div>
</template>

<style scoped>
.card {
    padding: 48px 24px;
    text-align: center;
}
</style>
