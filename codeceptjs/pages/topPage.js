const { I } = inject();

module.exports = {
  open() {
    I.amOnPage('/');
  },

  shouldBeOpened() {
    I.seeCurrentUrlEquals('/');
  },

  setAccount(account) {
    I.click(locate('.hd-search a').withText('会員登録'));
    I.fillField('input#name', account.userName);
    I.fillField('input#email', account.userEmail);
    I.fillField('input#password', account.userPassword);
    I.fillField('input#password_confirmation', account.userPassword);
    I.click(locate('button').withText('Register'));
  },

  // ログイン
  login(account) {
    I.click(locate('.hd-search a').withText('ログイン'));
    I.fillField('input#email', account.userEmail);
    I.fillField('input#password', account.userPassword);
    I.click(locate('button').withText('Log in'));
  },
};
