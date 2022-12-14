const { I } = inject();

module.exports = {
  shouldBeOpened() {
    I.seeCurrentUrlEquals('/blog');
  },
  open() {
    I.amOnPage('/blog');
  },
};
