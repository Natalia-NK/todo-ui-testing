import { test, expect } from '@playwright/test';

test.beforeEach(async ({page}) => {
    await page.goto('https://todo-app.tallinn-learning.ee/');
})

test('create todo item', async ({ page }) => {
    await page.getByTestId('text-input').fill('Test Todo Item 1');
    await page.getByTestId('text-input').press('Enter');
    await expect(page.getByTestId('todo-item')).toBeVisible();
});

test('create two todo items', async ({ page }) => {
    await page.getByTestId('text-input').fill('Test Todo Item 1');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('Test Todo Item 2');
    await page.getByTestId('text-input').press('Enter');
    const todoItemsNumber = await page.getByTestId('todo-item-label').count()
    console.log('number of items: ' + todoItemsNumber)
    expect(todoItemsNumber).toBe(2)
});

test('create items and activate it', async ({ page }) => {
    await page.getByTestId('text-input').fill('Test Todo Item 1');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('todo-item-toggle').click();
    await expect(page.getByTestId('todo-item')).toHaveClass('completed')
    await page.pause()
});

test('create items and delete it', async ({ page }) => {
    await page.getByTestId('text-input').fill('Test Todo Item 1');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('todo-item').hover();
    await page.getByRole('button', {name: '×'}).click();
});

test('create two items, activate one then click clear completed', async ({ page }) => {
    await page.getByTestId('text-input').fill('Test Todo Item 1');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('todo-item-toggle').click();
    await page.getByTestId('text-input').fill('Test Todo Item 2');
    await page.getByTestId('text-input').press('Enter');
    const todoItemsNumber: number = await page.getByTestId('todo-item-label').count()
    expect(todoItemsNumber).toBe(2);
});

test('create two items, activate one then click completed', async ({ page }) => {
    await page.getByTestId('text-input').fill('Test Todo Item 1');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('Test Todo Item 2');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('todo-item-toggle').first().click();
    const todoItemsNumber: number = await page.getByTestId('todo-item-label').count()
    expect(todoItemsNumber).toBe(2);
    await page.getByRole('link', {name: 'Completed'}).click();
    const todoItemsNumberAfterClear = await page.getByTestId('todo-item-label').count()
    expect (todoItemsNumberAfterClear).toBe(1)
});
test('create two items, activate one then click active', async ({ page }) => {
    await page.getByTestId('text-input').fill('Test Todo Item 1');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('Test Todo Item 2');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('todo-item-toggle').first().click();
    const todoItemsNumber: number = await page.getByTestId('todo-item-label').count()
    expect(todoItemsNumber).toBe(2);
    await page.getByRole('link', {name: 'Active'}).click();
    const todoItemsNumberAfterClear = await page.getByTestId('todo-item-label').count()
    expect (todoItemsNumberAfterClear).toBe(1)
});
test('create two items, activate one then click all filter', async ({ page }) => {
    await page.getByTestId('text-input').fill('Test Todo Item 1');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('Test Todo Item 2');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('todo-item-toggle').first().click();
    const todoItemsNumber: number = await page.getByTestId('todo-item-label').count()
    expect(todoItemsNumber).toBe(2);
    await page.getByRole('link', {name: 'All'}).click();
    const todoItemsNumberAfterClear = await page.getByTestId('todo-item-label').count()
    expect (todoItemsNumberAfterClear).toBe(2)
})