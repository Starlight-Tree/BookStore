Feature('書誌詳細ページ');

Before(({ detail }) => [detail.open()]);

Scenario(
  'データベース基礎（2022）修正課題①:書誌詳細画面にページ数・在庫状況・著者名が表示されること',
  ({ I }) => {
    const bookNumber = '301';
    const totalPageNumber = '999';
    const stockStatus = '在庫あり';
    const author = '藤本　知実';

    const locatorOfTotalPageNumber = locate('td').after(
      locate('th').withText('ページ数')
    );
    const locatorOfStockStatus = locate('td').after(
      locate('th').withText('在庫状況')
    );
    const locatorOfAuthor = locate('td').after(locate('th').withText('著'));
    const locatorOfTranslator = locate('td').after(locate('th').withText('訳'));

    I.amOnPage('/book/' + bookNumber);
    I.seeTextEquals(totalPageNumber, locatorOfTotalPageNumber);
    I.see(stockStatus, locatorOfStockStatus);
    I.see(author, locatorOfAuthor);
    I.dontSeeElement(locatorOfTranslator);
  }
).tag('No.03_1');