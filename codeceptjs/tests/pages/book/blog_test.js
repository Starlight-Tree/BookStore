const { blogPage } = require("../../../config/pages");

Feature('ブログページ');

Scenario(
    '自動化テスト課題05 システム開発プログラミング基礎（2022）修正課題①-2:ブログの記事のみの表示を確認',
        ({ I, blogPage }) => {
      blogPage.open();
      I.see('ブログ', '.information span');
      I.dontSee('お知らせ', '.information span');
      I.dontSee('特典情報', '.information span');
    }
  ).tag('No.05_2');

Scenario(
    '自動化テスト課題05 システム開発プログラミング基礎（2022）修正課題①-3:ブログ詳細の表示を確認',
    ({ I, blogPage }) => {
      const blogNumber = '253';
      const blogTitle = 'Blogテスト1';
      const blogText = 'これはブログ機能テスト演習課題用の記事です。';
  
      blogPage.open();
      I.click(
        locate('.information a').withAttr({
          href: `http://localhost/blog/${blogNumber}`,
        })
      );
      I.seeCurrentUrlEquals(`/blog/${blogNumber}`);
      I.see(blogTitle, '.information-detail h2');
      I.seeElement('.information-detail time');
      I.see(blogText, '.information-detail .information-detail__text');
    }
  ).tag('No.05_3');