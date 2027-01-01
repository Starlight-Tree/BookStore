const { I } = inject();

module.exports = {
  /**
   * @param {string} title
   */
  shouldBeOpened(title) {
    I.seeInCurrentUrl('/news/');
    I.see(title, 'h2');
  },
};
