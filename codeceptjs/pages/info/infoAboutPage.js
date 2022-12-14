const { I } = inject();

module.exports = {
  /**
   * 会社概要ページが表示されていることを確認する
   */
  shouldBeOpened() {
    I.seeCurrentUrlEquals(`/info/about`);
  },
};
