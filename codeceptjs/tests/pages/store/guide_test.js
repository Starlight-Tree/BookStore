Feature('EC - お買い物ガイドページ');

Scenario('お買い物ガイドが正しく表示されること', ({ I, storeGuidePage }) => {
  storeGuidePage.open();

  I.see('お買い物ガイド', 'h1');
  I.see('について', 'h2');
  I.see('お支払い方法', 'h2');
  I.see('説明', 'p');
});
