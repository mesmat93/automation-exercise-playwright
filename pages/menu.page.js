export class MenuPage {
  constructor(page) {
    this.page = page;

    // Menu locators
    this.menuDeleteAccount = page.locator('a[href="/delete_account"]');
  }
}