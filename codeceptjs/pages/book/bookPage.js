const { I } = inject();

module.exports = {
  locators: {
    searchKeyword: locate('#search_keyword'),
  },

  /**
   * @param {Object} options
   * @param {Object.<string, string>} options.queries
   */
  shouldBeOpened(options = {}) {
    const { queries } = options;
    const queryString = queries ? `?${new URLSearchParams(queries)}` : '';

    I.seeCurrentUrlEquals(`/book${queryString}`);
  },
};
