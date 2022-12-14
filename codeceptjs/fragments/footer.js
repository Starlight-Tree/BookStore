const root = locate('footer');

module.exports = {
  locators: {
    root,
    logo: root.find('img'),
    address: root
      .find('address')
      .withText('〒100-0014 東京都千代田区永田町1丁目7-1'),
    copyright: root.find('.ft-copyright p').withText('©'),
    nav: root.find('nav'),
  },
};
