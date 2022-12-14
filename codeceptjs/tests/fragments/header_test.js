Feature('ヘッダー');

Scenario('各要素が正しく表示されること', ({ I, topPage, header }) => {
  topPage.open();

  // ロゴ
  I.seeElement(header.locators.logo);

  // リンク
  within(header.locators.root, () => {
    I.see('TOP');
    I.see('新刊情報');
    I.see('カレンダー');
    I.see('書籍情報');
    I.see('お知らせ');
    I.see('編集部ブログ');
    I.see('レーベル');
    I.seeNumberOfElements('nav ul li', 7);
  });

  // 検索窓
  I.seeElement(header.locators.searchFormInput);
  I.seeElement(header.locators.searchFormSubmit);
});

Scenario(
  'ヘッダー内のリンクの遷移先が正しいこと',
  ({
    I,
    header,
    topPage,
    bookNewReleasePage,
    calendarPage,
    bookPage,
    newsPage,
    blogPage,
    labelPage,
  }) => {
    bookNewReleasePage.open();

    within(header.locators.root, () => {
      I.click('TOP');
      topPage.shouldBeOpened();

      I.click('新刊情報');
      bookNewReleasePage.shouldBeOpened();

      I.click('カレンダー');
      calendarPage.shouldBeOpened();

      I.click('書籍情報');
      bookPage.shouldBeOpened();

      I.click('お知らせ');
      newsPage.shouldBeOpened();

      I.click('編集部ブログ');
      blogPage.shouldBeOpened();

      I.click('レーベル');
      labelPage.shouldBeOpened();
    });
  }
);

Scenario(
  'キーワード検索が正しく動作すること',
  ({ I, header, topPage, bookPage }) => {
    topPage.open();

    // 空欄のまま検索する
    I.click(header.locators.searchFormSubmit);

    bookPage.shouldBeOpened({
      queries: {
        search_menu: 'keyword',
        tab: '3',
        keyword: '',
      },
    });
    I.seeAttributesOnElements(bookPage.locators.searchKeyword, {
      value: '',
    });
    I.see('件の商品が見つかりました');

    // 該当する書籍があるキーワードで検索する
    I.fillField(header.locators.searchFormInput, '3月号');
    I.click(header.locators.searchFormSubmit);

    bookPage.shouldBeOpened({
      queries: {
        search_menu: 'keyword',
        tab: '3',
        keyword: '3月号',
      },
    });
    I.seeAttributesOnElements(bookPage.locators.searchKeyword, {
      value: '3月号',
    });
    I.see('件の商品が見つかりました');

    // 該当する書籍がないキーワードで検索する
    I.fillField(header.locators.searchFormInput, '存在しない書籍名');
    I.click(header.locators.searchFormSubmit);

    bookPage.shouldBeOpened({
      queries: {
        search_menu: 'keyword',
        tab: '3',
        keyword: '存在しない書籍名',
      },
    });
    I.seeAttributesOnElements(bookPage.locators.searchKeyword, {
      value: '存在しない書籍名',
    });
    I.see('該当する商品が見つかりませんでした');
  }
);
