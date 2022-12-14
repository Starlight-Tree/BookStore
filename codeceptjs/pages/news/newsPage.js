const { I } = inject();

module.exports = {
  /**
   * お知らせ一覧ページが開かれているか確認する
   */
  shouldBeOpened() {
    I.seeCurrentUrlEquals('/news');
  },
};
