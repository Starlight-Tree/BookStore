Feature('会社情報');

Scenario(
  '自動化テスト課題06 システム開発プログラミング基礎（2022）修正課題②-2:採用情報・プライバシーポリシー・会社概要の各ページの表示を確認',
  ({ I }) => {
    const recruitText = 'ここに採用情報の本文が入ります。';
    I.amOnPage('/company/recruit');
    I.see('採用情報', '.headline h2');
    I.seeElement('.information-detail__header time');
    I.see(recruitText, '.information-detail__text');

    const privacyText = 'ここにプライバシーポリシーの本文が入ります。';
    I.amOnPage('/company/privacy');
    I.see('プライバシーポリシー', '.headline h2');
    I.seeElement('.information-detail__header time');
    I.see(privacyText, '.information-detail__text');

    const companyText = 'ここに会社概要の本文が入ります。';
    I.amOnPage('/company');
    I.see('会社概要', '.headline h2');
    I.seeElement('.information-detail__header time');
    I.see(companyText, '.information-detail__text');
  }
).tag('No.06_2');