import {flushPromises, mount} from '@vue/test-utils';
import {createPinia, setActivePinia} from 'pinia';
import {beforeEach, expect, test, vi} from 'vitest';
import {createMemoryHistory} from 'vue-router';
import App from './App.vue';
import {filterProducts, findProduct, products} from './data/catalogue';
import {createShopRouter} from './router';
import {useBasket} from './stores/basket';

beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
});

async function visit(path: string) {
    const router = createShopRouter(createMemoryHistory());
    router.push(path);
    await router.isReady();
    const page = mount(App, {global: {plugins: [createPinia(), router]}});
    await flushPromises();
    return {page, router};
}

test('every product has an id of its own', () => {
    expect(new Set(products.map((product) => product.id)).size).toBe(products.length);
});

test('filters by every word, category and stock, and sorts', () => {
    expect(filterProducts({term: 'copper  BLUE'}).map((product) => product.id)).toEqual(['blue-cable']);
    expect(filterProducts({category: 'power', inStock: true}).every((product) => product.category === 'power' && product.stock > 0)).toBe(true);
    const prices = filterProducts({sorting: 'cheapest'}).map((product) => product.price);
    expect(prices).toEqual(prices.toSorted((first, second) => first - second));
});

test('the basket adds up, charges delivery below the limit, and never exceeds the stock', () => {
    const basket = useBasket();
    basket.add('rocker-switch', 2);
    expect([basket.subtotal, basket.delivery, basket.total]).toEqual([1580, 790, 2370]);
    basket.add('home-battery', 99);
    expect(basket.quantityOf('home-battery')).toBe(findProduct('home-battery')!.stock);
    expect(basket.delivery).toBe(0);
    basket.add('quiet-generator');
    expect(basket.quantityOf('quiet-generator')).toBe(0);
    basket.setQuantity('home-battery', 0);
    expect(basket.count).toBe(2);
});

test('the basket survives a reload, but unknown products do not', () => {
    useBasket().add('brass-switch', 3);
    setActivePinia(createPinia());
    expect(useBasket().quantityOf('brass-switch')).toBe(3);
    localStorage.setItem('vue-ecommerce.basket.v1', '[["gone", 2], ["brass-switch", 1]]');
    setActivePinia(createPinia());
    expect(useBasket().lines).toHaveLength(1);
});

test('the address decides what the list shows', async () => {
    const {page, router} = await visit('/products?category=wiring&term=switch');
    expect(page.findAll('article h3').map((title) => title.text())).toEqual(['Rocker Switch', 'Brass Switch']);
    await page.find('select').setValue('dearest');
    await flushPromises();
    expect(router.currentRoute.value.query.sort).toBe('dearest');
    expect(page.find('article h3').text()).toBe('Brass Switch');
});

test('buys something from beginning to end', async () => {
    const {page, router} = await visit('/products/amber-filament-bulb');
    await page.find('[aria-label="One more"]').trigger('click');
    await page.find('main form').trigger('submit');
    expect(page.find('.count').text()).toBe('2');
    await router.push('/checkout');
    await flushPromises();
    await page.find('main form').trigger('submit');
    expect(page.text()).toContain('Email is missing.');
    for (const [name, value] of Object.entries({name: 'Ada', email: 'ada@example.com', address: '1 Main Street', city: 'Lagos'})) {
        await page.find(`input[name="${name}"]`).setValue(value);
    }
    await page.find('main form').trigger('submit');
    await vi.waitFor(() => expect(page.text()).toContain('Thank you, Ada'), {timeout: 5000});
    expect(page.text()).toContain('$25.70');
    expect(page.find('.count').text()).toBe('0');
});

test('an unknown product gives the page for what is not found', async () => {
    const {page} = await visit('/products/nothing');
    expect(page.text()).toContain('There is nothing here');
});
