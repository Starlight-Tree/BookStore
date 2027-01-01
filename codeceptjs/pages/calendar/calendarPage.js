const { I } = inject();

module.exports = {
  /**
   * @param {number} monthOffset
   */
  shouldBeOpened(monthOffset = 0) {
    const date = new Date();
    date.setMonth(date.getMonth() + monthOffset);

    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    I.seeCurrentUrlEquals(`/calender/${year}/${month}`);
  },
};
