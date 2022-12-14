// in this file you can append custom step methods to 'I' object

module.exports = function () {
  return actor({
    resizeWindowToTabletSize() {
      this.resizeWindow(960, 900);
    },
    /**
     * 一つ前のページに戻る
     */
    backToPreviousPage() {
      this.executeScript('window.history.back();');
    },
  });
};
