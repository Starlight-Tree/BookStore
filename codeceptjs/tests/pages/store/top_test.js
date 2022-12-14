Feature('EC - TOPページ');

Before(({ storeTopPage }) => {
  storeTopPage.open();
});

Scenario('各種文言が表示されること', ({ I }) => {
  I.see('商品一覧', 'h2');
  I.see('公式オンラインストア', 'p');
  I.see('限定グッズや人気の書籍を特別価格で！', 'p');
});

Scenario('商品一覧が表示されること', ({ I, storeTopPage }) => {
  // 最初と最後の商品だけテストする
  const firstProduct = storeTopPage.locators.productList.first();
  const lastProduct = storeTopPage.locators.productList.last();

  within(firstProduct, () => {
    // 画像・商品名・価格 を確認
    I.seeElement("//img[starts-with(@src, 'https://cdn.shopify.com')]");
    I.seeElement('h2');
    I.seeElement("//p[starts-with(text(), '￥')]");
  });

  within(lastProduct, () => {
    // 画像・商品名・価格 を確認
    I.seeElement("//img[starts-with(@src, 'https://cdn.shopify.com')]");
    I.seeElement('h2');
    I.seeElement("//p[starts-with(text(), '￥')]");
  });
});

Scenario(
  '商品をクリックすると商品詳細画面に遷移すること',
  async ({ I, storeTopPage, storeProductPage }) => {
    // 売り切れ (SOLD OUT) ではない製品
    const availableProduct = storeTopPage.locators.productList
      .find('a')
      .first();
    const availableProductName = await I.grabTextFrom(
      availableProduct.find('h2')
    );

    I.click(availableProduct);
    storeProductPage.shouldBeOpened(availableProductName);
  }
);
