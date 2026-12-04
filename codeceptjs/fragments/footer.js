const root = locate('footer');

module.exports = {
  locators: {
    root,
    logo: root.find('img'),
    address: root
      .find('address')
      .withText('〒000-0000 星明かり県星野市1丁目2-3（架空の住所）'),
    copyright: root.find('.ft-copyright p').withText('©'),
    nav: root.find('nav'),
  },
};
