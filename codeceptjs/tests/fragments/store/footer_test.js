Feature('EC - フッター');

Scenario(
  '各要素が正しく表示されること',
  ({ I, storeGuidePage, storeFooter }) => {
    storeGuidePage.open();

    I.seeElement(storeFooter.locators.logo);
    I.seeElement(storeFooter.locators.copyright);
  }
);

Scenario(
  'ロゴをクリックすると EC サイトの TOP ページに遷移すること',
  ({ I, storeGuidePage, storeTopPage, storeFooter }) => {
    storeGuidePage.open();

    I.click(storeFooter.locators.logo);
    storeTopPage.shouldBeOpened();
  }
);
