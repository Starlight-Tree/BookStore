const { I } = inject();

module.exports = {
  /**
   * Q&Aページが表示されていることを確認する
   */
  shouldBeOpened() {
    I.seeCurrentUrlEquals(`/info/qanda`);
  },
};
