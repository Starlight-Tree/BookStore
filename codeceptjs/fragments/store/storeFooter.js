const root = locate('#store-root footer');

module.exports = {
  locators: {
    root,
    logo: root.find('img'),
    copyright: root.find('p').withText('©'),
  },
};
