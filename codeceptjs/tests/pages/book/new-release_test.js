Feature('新刊情報ページ');

Scenario('新刊情報', async ({ I, bookNewReleasePage }) => {
  await bookNewReleasePage.open();
  await bookNewReleasePage.shouldBeOpened();
});

Scenario('表示内容-表示内容', async ({ I, bookNewReleasePage }) => {
  // 限度表示件数
  const displayedResults = 5;

  await bookNewReleasePage.open();

  const itemQuantity = await I.grabNumberOfVisibleElements(
    `//div[@class="newbook-box"]`
  );
  await bookNewReleasePage.numCheck(itemQuantity, displayedResults);
  await bookNewReleasePage.ascOrderCheck(itemQuantity);
});

Scenario(
  '表示内容ー今月の新刊・書影画像・書籍名',
  async ({ I, bookNewReleasePage }) => {
    await bookNewReleasePage.open();
    await I.scrollTo('//div[@class="headline"]');
    await bookNewReleasePage.checkText('今月の新刊');
    await bookNewReleasePage.checkElement(
      '//div[@class="newbook-box"][1]//img'
    );
    await bookNewReleasePage.checkElement(
      '//div[@class="newbook-box__document--title"]'
    );
    // 立ち読みボタン
    await bookNewReleasePage.checkElement('//div[@class="newbook-box"][1]//a');
  }
);

Scenario('表示内容ー発売日・価格', async ({ I, bookNewReleasePage }) => {
  await bookNewReleasePage.open();

  const itemQuantity = await I.grabNumberOfVisibleElements(
    `//div[@class="newbook-box"]`
  );
  await bookNewReleasePage.dateFormatCheck(itemQuantity);
  await bookNewReleasePage.priceFormatCheck(itemQuantity);
});

Scenario('表示内容ー書籍情報', async ({ bookNewReleasePage }) => {
  await bookNewReleasePage.open();
  await bookNewReleasePage.booksInfoCheck();
});

Scenario('遷移1', async ({ bookNewReleasePage }) => {
  await bookNewReleasePage.open();
  await bookNewReleasePage.pageTransition();
});

Scenario('遷移2', async ({ I, bookNewReleasePage }) => {
  await bookNewReleasePage.open();
  await I.click('新刊情報');
  await I.click(`//div[@class="newbook-box"]//img`);
  await I.click('新刊情報');
  await I.click(`//div[@class="newbook-box__document--title"]`);
  await I.click('新刊情報');
  await I.scrollPageToBottom();
  await I.wait(5);
  await I.click('立ち読み');
});

Scenario(
  '自動化テスト課題04 データベース基礎（2022）修正課題②-1:新刊情報画面にページ数が表示されること',
  ({ I, bookNewReleasePage }) => {
    const bookNumber = '301';
    const totalPageNumber = '999';

    const locatorOfNewBookBox = locate('.newbook-box').withDescendant(
      locate('a').withAttr({
        href: `http://localhost/book/${bookNumber}`,
      })
    );
    const locatorOfTotalPageNumber = locate(
      locate(locatorOfNewBookBox).find('li').withText('ページ数')
    )
      .find('span')
      .at(2);

    bookNewReleasePage.open();
    I.seeTextEquals(totalPageNumber, locatorOfTotalPageNumber);
  }
).tag('No.04_1');

Scenario(
  '自動化テスト課題04 データベース基礎（2022）修正課題②-2:新刊情報画面に在庫状況が表示されること',
  ({ I, bookNewReleasePage }) => {
    const bookNumber = '301';
    const stockStatus = '在庫あり';

    const locatorOfNewBookBox = locate('.newbook-box').withDescendant(
      locate('a').withAttr({
        href: `http://localhost/book/${bookNumber}`,
      })
    );
    const locatorOfStockStatus = locate(
      locate(locatorOfNewBookBox).find('li').withText('在庫状況')
    )
      .find('span')
      .at(2);

    bookNewReleasePage.open();
    I.see(stockStatus, locatorOfStockStatus);
  }
).tag('No.04_2');