const { I } = inject();

module.exports = {
  /**
   * お問い合わせページが表示されていることを確認する
   */
  shouldBeOpened() {
    I.seeCurrentUrlEquals(`/info/contact`);
  },
};
