const { I } = inject();

const waitForLoading = () => {
  I.waitForInvisible(locate('div').withText('Loading...'), 5);
};

module.exports = {
  shouldBeOpened(productName) {
    waitForLoading();
    I.see('商品情報', 'h2');
    I.see(productName, 'h1');
  },
};
