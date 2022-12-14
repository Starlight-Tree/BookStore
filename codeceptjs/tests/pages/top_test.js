Feature('TOPページ');

Before(({ topPage }) => [topPage.open()]);

Scenario(
  '「新刊情報」セクションが正しく表示されること',
  ({ I, bookNewReleasePage }) => {
    I.see(`新刊情報`);
    I.see(`新刊情報一覧→`);

    const newBookList = locate('.books-single').at(1);
    within(newBookList, () => {
      I.seeNumberOfElements('.books__bibl', 6);
    });

    I.click(`新刊情報一覧→`);
    bookNewReleasePage.shouldBeOpened();
  }
);

Scenario('「刊行予定」セクションが正しく表示されること', ({ I }) => {
  I.see(`刊行予定`);

  const upcomingBookList = locate('.books-single').at(2);
  within(upcomingBookList, () => {
    I.seeNumberOfElements('.books__bibl', 6);
  });
});

Scenario(
  '「お知らせ」セクションが正しく表示されること',
  async ({ I, newsPage, newsDetailPage }) => {
    const news = locate('.information ul li');
    I.seeNumberOfElements(news, 5);
    I.see('お知らせ', 'h2');
    I.see('お知らせ一覧→');

    // 最初のお知らせをクリック
    const firstNewsTitle = await I.grabTextFrom(news.first().find('p'));
    I.click(news.first());
    newsDetailPage.shouldBeOpened(firstNewsTitle);

    I.backToPreviousPage();

    // 「お知らせ一覧→」ボタンをクリック
    I.click('お知らせ一覧→');
    newsPage.shouldBeOpened();
  }
);

Scenario('WEBプログラミング基礎（2022）修正課題1', ({ I }) => {
  // I.see('everiGO専用のシステム教材です',locate("p").after("h1"))
  // I.see('everiGO専用のシステム教材です',locate("p").after('h1')) }
  I.see('everiGO専用のシステム教材です', locate('.hd-logo').find('p').after('h1')) }
).tag("01-1");

Scenario('WEBプログラミング基礎（2022）修正課題1', ({ I }) => {
  within(
    '.hd-logo',
    () => {I.see('everiGO専用のシステム教材です', locate('p').after('h1'))}
  )
}).tag("01-2");

Scenario('WEBプログラミング基礎（2022）修正課題2', ({ I }) => {
  I.see('知識よりも実践に重きを置いた講座です', locate('.hd-logo p').at(2));
  I.see(
    '本システムの修正を繰り返すことで開発技術を身に着けます',
    locate('.hd-logo p').at(3)
  );
  I.seeCssPropertiesOnElements(locate('.hd-logo p').at(1), {
    'font-size': '18px',
  });
  I.seeCssPropertiesOnElements(locate('.hd-logo p').at(2), {
    'font-size': '18px',
  });
  I.seeCssPropertiesOnElements(locate('.hd-logo p').at(3), {
    'font-size': '18px',
  });
  
  I.resizeWindow(960, 900);
  
  I.see('知識よりも実践に重きを置いた講座です', locate('.hd-logo p').at(2));
  I.see(
    '本システムの修正を繰り返すことで開発技術を身に着けます',
    locate('.hd-logo p').at(3)
  );
  I.seeCssPropertiesOnElements(locate('.hd-logo p').at(1), {
    'font-size': '14px',
  });
  I.seeCssPropertiesOnElements(locate('.hd-logo p').at(2), {
    'font-size': '14px',
  });
  I.seeCssPropertiesOnElements(locate('.hd-logo p').at(3), {
    'font-size': '14px',
  });
}).tag('No.02-1');

Scenario(
  'WEBプログラミング基礎（2022）修正課題2：ヘッダーロゴ下部に、正しい文言と大きさで説明文が表示されること',
  ({ I }) => {
    const p1 = locate('.hd-logo p').at(1);
    const p2 = locate('.hd-logo p').at(2);
    const p3 = locate('.hd-logo p').at(3);

    I.see('知識よりも実践に重きを置いた講座です', p2);
    I.see('本システムの修正を繰り返すことで開発技術を身に着けます', p3);
    I.seeCssPropertiesOnElements(p1, {
      'font-size': '18px',
    });
    I.seeCssPropertiesOnElements(p2, {
      'font-size': '18px',
    });
    I.seeCssPropertiesOnElements(p3, {
      'font-size': '18px',
    });

    I.resizeWindowToTabletSize();

    I.see('知識よりも実践に重きを置いた講座です', p2);
    I.see('本システムの修正を繰り返すことで開発技術を身に着けます', p3);
    I.seeCssPropertiesOnElements(p1, {
      'font-size': '14px',
    });
    I.seeCssPropertiesOnElements(p2, {
      'font-size': '14px',
    });
    I.seeCssPropertiesOnElements(p3, {
      'font-size': '14px',
    });
  }
).tag('No.02').tag('view').tag('css');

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

Scenario(
  '自動化テスト課題04 データベース基礎（2022）修正課題②-3:トップページのおすすめの本に表示されること',
  ({ I }) => {
    const bookNumber = '301';

    const locatorOfRecommendBooksSection = locate('.books-single')
      .after(locate('.headline').withText('おすすめ'))
      .first();
    const locatorOfRecommendBookElement = locate(
      locatorOfRecommendBooksSection
    ).find('.books__bibl');

    I.seeElement(
      locate(locatorOfRecommendBookElement).withDescendant(
        locate('a').withAttr({ href: `http://localhost/book/${bookNumber}` })
      )
    );
  }
).tag('No.04_3');

Scenario(
  '自動化テスト課題05 システム開発プログラミング基礎（2022）修正課題①-1:ブログ一覧の表示を確認',
  ({ I, topPage }) => {
    const blogTitle = 'Blogテスト1';

    topPage.open();
    I.click(locate('.hd-global a').withText('ブログ'));
    I.seeCurrentUrlEquals('/blog');
    I.see('ブログ', '.information span');
    I.seeElement('.information time');
    I.see(blogTitle, '.information p');
  }
).tag('No.05_1');

Scenario(
  '自動化テスト課題06 システム開発プログラミング基礎（2022）修正課題②-1:フッターのリンクの動作を確認',
  ({ I, topPage }) => {
    I.click('採用情報', locate('.ft-navigation a').at(1));
    I.seeCurrentUrlEquals('/company/recruit');
    I.see('採用情報', '.headline h2');

    topPage.open();
    I.click('プライバシーポリシー', locate('.ft-navigation a').at(2));
    I.seeCurrentUrlEquals('/company/privacy');
    I.see('プライバシーポリシー', '.headline h2');

    topPage.open();
    I.click('会社概要', locate('.ft-navigation a').at(3));
    I.seeCurrentUrlEquals('/company');
    I.see('会社概要', '.headline h2');

    topPage.open();
    I.click('お問い合わせ', locate('.ft-navigation a').at(4));
    I.seeCurrentUrlEquals('/company/contact');
    I.see('お問い合わせフォーム', '.page-title');
  }
).tag('No.06_1');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-01:ログインボタン及び会員登録ボタンの表示を確認',
  ({ I }) => {
    I.seeElement(locate('.hd-search a').withText('ログイン'));
    I.seeElement(locate('.hd-search a').withText('会員登録'));
  }
).tag('No.07_01');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-02:会員登録ボタン押下後、会員登録画面への遷移を確認',
  ({ I }) => {
    I.click(locate('.hd-search a').withText('会員登録'));
    I.seeCurrentUrlEquals('/register');
  }
).tag('No.07_02');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-03:会員登録実行及びプロフィール画面への遷移の確認',
  ({ I, topPage, account01 }) => {
    topPage.setAccount(account01);
    I.say('会員登録実行');

    I.seeCurrentUrlEquals('/profile');
    I.say('プロフィール画面への遷移を確認');

    I.seeAttributesOnElements('input#name', { value: account01.userName });
    I.seeAttributesOnElements('input#email', { value: account01.userEmail });
    I.say('登録した会員情報を確認');
  }
).tag('No.07_03');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-04:ログインボタン押下後、ログイン画面への遷移を確認',
  ({ I }) => {
    I.click(locate('.hd-search a').withText('ログイン'));
    I.seeCurrentUrlEquals('/login');
  }
).tag('No.07_04');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-05:ログイン実行からのプロフィール画面への遷移を確認',
  ({ I, topPage, account01 }) => {
    topPage.login(account01);
    I.say('ログイン実行');

    I.seeCurrentUrlEquals('/profile');
    I.say('プロフィール画面への遷移を確認');

    I.seeAttributesOnElements('input#name', { value: account01.userName });
    I.seeAttributesOnElements('input#email', { value: account01.userEmail });
    I.say('登録されている会員情報を確認');
  }
).tag('No.07_05');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-06:ログイン時のログアウトボタンの表示の確認',
  ({ I, topPage, account01 }) => {
    topPage.login(account01);
    I.seeElement(locate('button').withText('ログアウト'));
  }
).tag('No.07_06');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-07:ログアウト後のログアウトボタンの非表示の確認',
  ({ I, topPage, account01 }) => {
    topPage.login(account01);
    I.click(locate('button').withText('ログアウト'));
    I.waitUrlEquals('', 5);
    I.dontSeeElement(locate('button').withText('ログアウト'));
  }
).tag('No.07_07');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-08:ユーザーアカウントの削除実行を確認',
  ({ I, topPage, account01 }) => {
    topPage.login(account01);
    I.click(locate('button').withText('Delete Account'));
    I.fillField('.p-6 input#password', account01.userPassword);
    I.click(locate('button').withText('Delete Account').at(2));
    I.say('ユーザーアカウントの削除実行を確認');
  }
).tag('No.07_08');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-09:ユーザーアカウント削除後はログインできないことを確認',
  ({ I, topPage, account01 }) => {
    topPage.login(account01);
    I.see('These credentials do not match our records.', 'li');
    I.say('ユーザーアカウント削除後はログインできないことを確認');
  }
).tag('No.07_09');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-10:会員情報の更新機能の確認（会員登録からの会員情報更新）',
  ({ I, topPage, account01, account02 }) => {
    topPage.setAccount(account01);
    I.say('会員情報の初期登録');

    I.fillField('input#name', account02.userName);
    I.fillField('input#email', account02.userEmail);
    I.click(locate('button').withText('Save').at(1));
    I.say('名前・メールアドレスの更新成功');

    I.fillField('input#current_password', account01.userPassword);
    I.fillField('input#password', account02.userPassword);
    I.fillField('input#password_confirmation', account02.userPassword);
    I.click(locate('button').withText('Save').at(2));
    I.say('パスワードの更新成功');

    I.seeAttributesOnElements('input#name', { value: account02.userName });
    I.seeAttributesOnElements('input#email', { value: account02.userEmail });
    I.say('更新された会員情報を確認');
  }
).tag('No.07_10_01');

Scenario(
  '自動化テスト課題07 システム開発プログラミング基礎（2022）修正課題⑤-11:会員情報更新で使ったユーザーアカウントの削除',
  ({ I, topPage, account02 }) => {
    topPage.login(account02);
    I.click(locate('button').withText('Delete Account'));
    I.fillField('.p-6 input#password', account02.userPassword);
    I.click(locate('button').withText('Delete Account').at(2));
    I.say('更新されたユーザーアカウントの削除成功');
  }
).tag('No.07_10_02');