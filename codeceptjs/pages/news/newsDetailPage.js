const { I } = inject();

module.exports = {
  /**
   * お知らせ詳細ページが開かれているか確認する
   * @param {string} title
   */
  shouldBeOpened(title) {
    I.seeInCurrentUrl('/news/');
    I.see(title, 'h2');
  },
};
