const { I } = inject();

module.exports = {
  /**
   * ECサイトのお買い物ガイドページを開く
   */
  open() {
    I.amOnPage('/store/guide');
    I.waitForText('お買い物ガイド');
  },

  /**
   * ECサイトのお買い物ガイドページが表示されていることを確認する
   */
  shouldBeOpened() {
    I.seeCurrentUrlEquals('/store/guide');
  },
};
