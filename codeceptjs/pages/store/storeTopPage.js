const { I } = inject();

const waitForLoading = () => {
  I.waitForInvisible(locate('div').withText('Loading...'), 5);
};

module.exports = {
  locators: {
    productList: locate('.chakra-container').at(2).find('.chakra-linkbox'),
  },

  open() {
    I.amOnPage('/store/');
    waitForLoading();
  },

  shouldBeOpened() {
    I.seeCurrentUrlEquals('/store/');
  },
};
