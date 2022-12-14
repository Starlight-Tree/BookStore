const { I } = inject();

const root = locate('#store-root header');

module.exports = {
  locators: {
    root,
    logo: root.find('img'),
    helpIcon: root.find('button').at(1),
    cartIcon: root.find('button').at(2),
    cartCloseIcon: locate('.chakra-portal')
      .find('button')
      .withAttr({ 'aria-label': 'カートを閉じる' }),
  },

  openCart() {
    const cartIcon = root.find('button').at(2);

    I.click(cartIcon);
    I.wait(1); // カートを開くアニメーションを待機
  },

  closeCart() {
    const cartCloseIcon = locate('.chakra-portal')
      .find('button')
      .withAttr({ 'aria-label': 'カートを閉じる' });

    I.click(cartCloseIcon);
    I.wait(1); // カートを閉じるアニメーションを待機
  },
};
