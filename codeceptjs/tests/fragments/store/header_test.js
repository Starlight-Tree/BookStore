Feature('EC - ヘッダー');

Scenario(
  '各要素が正しく表示されること',
  ({ I, storeGuidePage, storeHeader }) => {
    storeGuidePage.open();

    I.seeElement(storeHeader.locators.logo);
    I.seeElement(storeHeader.locators.cartIcon);
    I.seeElement(storeHeader.locators.helpIcon);
  }
);

Scenario(
  '「？」アイコンの押下でお買い物ガイドページに遷移すること',
  ({ I, storeTopPage, storeGuidePage, storeHeader }) => {
    storeTopPage.open();

    I.click(storeHeader.locators.helpIcon);
    storeGuidePage.shouldBeOpened();
  }
);

Scenario(
  'カートアイコンを押下でカートドロワーが開き、「x」アイコンで閉じること',
  ({ I, storeTopPage, storeHeader }) => {
    storeTopPage.open();

    storeHeader.openCart();
    I.see('Cart');
    I.see('カート内に商品がありません。');

    storeHeader.closeCart();
    I.dontSee('Cart');
    I.dontSee('カート内に商品がありません。');
  }
);
