const root = locate('header');
const searchForm = root.find('.hd-search form');

module.exports = {
  locators: {
    root,
    logo: root.find('.hd-logo img'),
    searchFormInput: searchForm.find('input[name=keyword]'),
    searchFormSubmit: searchForm.find('input[type=submit]'),
  },
};
