const { I } = inject();

module.exports = {
  open() {
    I.amOnPage('/store/guide');
    I.waitForText('お買い物ガイド');
  },

  shouldBeOpened() {
    I.seeCurrentUrlEquals('/store/guide');
  },
};
