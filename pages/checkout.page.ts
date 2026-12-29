import { type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly title: Locator;
  readonly subtotal: Locator;
  readonly completeHeader: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.title = page.getByTestId('title');
    this.subtotal = page.getByTestId('subtotal-label');
    this.completeHeader = page.getByTestId('complete-header');
    this.error = page.getByTestId('error');
  }

  async waitForInformationStep(): Promise<void> {
    await this.page.waitForURL(/checkout-step-one/);
    await this.title.filter({ hasText: 'Checkout: Your Information' }).waitFor();
  }

  async waitForOverviewStep(): Promise<void> {
    await this.page.waitForURL(/checkout-step-two/);
    await this.title.filter({ hasText: 'Checkout: Overview' }).waitFor();
  }

  async fillShippingInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.waitForInformationStep();
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async overviewTitle(): Promise<string> {
    await this.waitForOverviewStep();
    return (await this.title.textContent())?.trim() ?? '';
  }

  async subtotalAmount(): Promise<number> {
    await this.waitForOverviewStep();
    const text = (await this.subtotal.textContent()) ?? '';
    return Number(text.split('$')[1]);
  }

  async finishOrder(): Promise<void> {
    await this.waitForOverviewStep();
    await this.finishButton.click();
    await this.page.waitForURL(/checkout-complete/);
    await this.completeHeader.filter({ hasText: 'Thank you for your order!' }).waitFor();
  }

  async completionMessage(): Promise<string> {
    return (await this.completeHeader.textContent())?.trim() ?? '';
  }

  async errorMessage(): Promise<string> {
    await this.error.waitFor();
    return (await this.error.textContent())?.trim() ?? '';
  }
}
