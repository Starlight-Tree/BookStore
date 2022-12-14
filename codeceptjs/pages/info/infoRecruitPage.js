const { I } = inject();

module.exports = {
  /**
   * 採用情報ページが表示されていることを確認する
   */
  shouldBeOpened() {
    I.seeCurrentUrlEquals(`/info/recruit`);
  },
};
