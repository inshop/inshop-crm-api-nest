import type { Page } from '@playwright/test';

/**
 * Presses the delete button of a show or edit page and answers the browser's confirm box.
 * It returns the question the box asked, so a test can check it.
 */
export async function pressDelete(
  page: Page,
  answer: 'accept' | 'dismiss',
): Promise<string> {
  let question = '';
  page.once('dialog', (dialog) => {
    question = dialog.message();
    return answer === 'accept' ? dialog.accept() : dialog.dismiss();
  });
  await page.getByRole('button', { name: 'Delete' }).click();
  return question;
}
