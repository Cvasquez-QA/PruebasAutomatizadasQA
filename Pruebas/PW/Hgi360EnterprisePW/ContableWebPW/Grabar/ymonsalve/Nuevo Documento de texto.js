import { test } from '@playwright/test';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

test.describe('INC0000 Grabacion Prueba', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://mi.hgi360.com/');
    });

    test('GRABACION', async ({ page }) => {

    });
});

