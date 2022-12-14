const { I } = inject();

module.exports = {
  /**
   * プライバシーポリシーページが表示されていることを確認する
   */
  shouldBeOpened() {
    I.seeCurrentUrlEquals(`/info/privacy`);
  },
};
