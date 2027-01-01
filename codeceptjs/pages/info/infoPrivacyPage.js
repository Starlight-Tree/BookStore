const { I } = inject();

module.exports = {
  shouldBeOpened() {
    I.seeCurrentUrlEquals(`/info/privacy`);
  },
};
