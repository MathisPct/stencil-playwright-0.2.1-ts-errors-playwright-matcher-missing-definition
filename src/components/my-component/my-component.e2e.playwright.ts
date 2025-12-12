import { test, E2EPage } from "@stencil/playwright";
import { expect } from "@playwright/test";

test.describe('MyComponent', () => {
    test.describe('Events', () => {
        test('test', async ({ page }: { page: E2EPage }) => {
            await page.setContent(`
                <form>
                    <button type="submit">test</button>
                </form>
            `)

            const button = await page.locator('button');
            const form = page.locator('form');
            await form.evaluate((el) => {
                el.addEventListener('submit', (e) => {
                    e.preventDefault(); // avoid page reload
                });
            });

            button.click();

            const submitEventSpy = await form.spyOnEvent('submit');

            await expect(submitEventSpy).toHaveFirstReceivedEventDetail(1);
            await expect(submitEventSpy).toHaveNthReceivedEventDetail(0, { });
        });
    });
});
