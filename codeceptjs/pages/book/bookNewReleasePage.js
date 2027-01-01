const assert = require('assert');

const { I } = inject();

module.exports = {
  open() {
    I.amOnPage('/book/new-release');
  },

  shouldBeOpened() {
    I.seeCurrentUrlEquals('/book/new-release');
  },

  async checkText(ckText) {
    await I.see(ckText);
    await I.wait(0.5);
  },

  async checkElement(ckElement) {
    await I.seeElement(ckElement);
    await I.wait(0.5);
  },

  async dateFormatCheck(iQ) {
    // 日付をチェックするための正規表現 条件：前後一致の"2桁年1〜2桁月1〜2桁日"
    const format = /^\d{2}年\d{1,2}月\d{1,2}日$/;

    for (let i = 0; i < iQ; i++) {
      const checkData = await I.grabTextFrom(
        `//div[@class="newbook-box"][${i + 1}]/div[2]/div[2]/ul/li[1]/span[2]`
      );
      assert.match(checkData, format);
    }
  },
  async priceFormatCheck(iQ) {
    // 価格をチェックするための正規表現 条件：前後一致の"¥"と、3桁ごとにカンマで区切った数
    const format = /^¥\d{1,3}(,\d{3})*$/;

    for (let i = 0; i < iQ; i++) {
      const checkData = await I.grabTextFrom(
        `//div[@class="newbook-box"][${i + 1}]/div[2]/div[2]/ul/li[2]/span[2]`
      );
      assert.match(checkData, format);
    }
  },

  // 表示件数チェック
  numCheck(iQ, disRes) {
    assert.ok(iQ <= disRes, `${disRes}件までのところ、${iQ}件表示されています`);
  },
  // 発売日の昇順チェック
  async ascOrderCheck(iQ) {
    let previous = '';

    for (let i = 0; i < iQ; i++) {
      const bookRelease = await I.grabTextFrom(
        `//div[@class="newbook-box"][${i + 1}]//span[2]`
      );
      // 月と日は 1 桁のことがあるので、2 桁にそろえてから比べる
      const current = bookRelease
        .match(/\d+/g)
        .map((number) => number.padStart(2, '0'))
        .join('');
      assert.ok(
        previous <= current,
        `${i + 1}件目の発売日（${bookRelease}）が、前の書籍より前です`
      );
      previous = current;
    }
  },
  async booksInfoCheck() {
    const booksInfomationItem = await I.grabNumberOfVisibleElements(
      `//table/tbody/tr`
    );
    for (let i = 0; i < booksInfomationItem; i++) {
      const bookInfoL = await I.grabTextFrom(`//table/tbody/tr[${i + 1}]/th`);
      const bookInfoR = await I.grabTextFrom(`//table/tbody/tr[${i + 1}]/td`);
      await this.checkText(bookInfoL);
      await this.checkText(bookInfoR);
      console.log(bookInfoL + ':' + bookInfoR);
    }
  },

  async pageTransition() {
    const booksNumber = await I.grabNumberOfVisibleElements(
      `//div[@class="newbook-box"]`
    );
    if (booksNumber < 5) {
      await I.dontSeeElement('.pager');
    }

    const pageArray = ['1', '2', '3', '最初', '最後'];
    for (let i = 0; i < pageArray.length; i++) {
      await I.click(pageArray[i]);
      await I.wait(3);
      for (let j = 0; j < pageArray.length; j++) {
        if (
          (await I.grabAttributeFrom(
            `//div[@class="pager"]/ul/li[${j + 1}]`,
            'class'
          )) === 'current'
        ) {
          console.log(j + ':有');
        } else {
          console.log(j + ':無');
        }
      }
    }
  },
};
