import {createRouter, createWebHashHistory, type RouterHistory} from 'vue-router';
import {findProduct} from './data/catalogue';
import HomePage from './pages/HomePage.vue';

export function createShopRouter(history: RouterHistory = createWebHashHistory()) {
    const router = createRouter({
        history,
        routes: [
            {path: '/', name: 'home', component: HomePage},
            {path: '/products', name: 'products', component: () => import('./pages/ProductsPage.vue'), meta: {title: 'Products'}},
            {path: '/products/:id', name: 'product', component: () => import('./pages/ProductPage.vue'), props: true, beforeEnter: (to) => findProduct(String(to.params.id)) ? true : {name: 'not-found', params: {path: to.path.slice(1).split('/')}}},
            {path: '/basket', name: 'basket', component: () => import('./pages/BasketPage.vue'), meta: {title: 'Basket'}},
            {path: '/checkout', name: 'checkout', component: () => import('./pages/CheckoutPage.vue'), meta: {title: 'Checkout'}},
            {path: '/orders/:number', name: 'order', component: () => import('./pages/OrderPage.vue'), props: true, meta: {title: 'Thank you'}},
            {path: '/:path(.*)*', name: 'not-found', component: () => import('./pages/NotFoundPage.vue'), meta: {title: 'Not found'}}
        ],
        scrollBehavior: (to, from, saved) => saved ?? (to.path === from.path ? false : {top: 0})
    });
    router.afterEach((to) => {
        const title = to.name === 'product' ? findProduct(String(to.params.id))?.name : to.meta.title;
        document.title = title ? `${title} - Filament` : 'Filament';
    });
    return router;
}
