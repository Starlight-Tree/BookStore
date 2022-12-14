Feature('フッター');

Scenario('各要素が正しく表示されること', ({ I, topPage, footer }) => {
  topPage.open();

  I.seeElement(footer.locators.logo);
  I.seeElement(footer.locators.address);
  I.seeElement(footer.locators.copyright);
  I.seeElement(footer.locators.nav);

  within(footer.locators.nav, () => {
    I.see('採用情報');
    I.see('プライバシーポリシー');
    I.see('会社概要');
    I.see('お問い合わせ');
    I.see('よくある質問');
    I.seeNumberOfElements('ul li a', 5);
  });
});

Scenario(
  'フッター内のリンクの遷移先が正しいこと',
  ({
    I,
    topPage,
    footer,
    infoRecruitPage,
    infoPrivacyPage,
    infoAboutPage,
    infoContactPage,
    infoQandaPage,
  }) => {
    topPage.open();

    within(footer.locators.nav, () => {
      I.click('採用情報');
      infoRecruitPage.shouldBeOpened();
      I.backToPreviousPage();

      I.click('プライバシーポリシー');
      infoPrivacyPage.shouldBeOpened();
      I.backToPreviousPage();

      I.click('会社概要');
      infoAboutPage.shouldBeOpened();
      I.backToPreviousPage();

      I.click('お問い合わせ');
      infoContactPage.shouldBeOpened();
      I.backToPreviousPage();

      I.click('よくある質問');
      infoQandaPage.shouldBeOpened();
      I.backToPreviousPage();
    });
  }
);
