const { I } = inject();

module.exports = {
  /**
   * 新刊情報ページを開く
   */
  open() {
    I.amOnPage('/book/new-release');
  },

  /**
   * 新刊情報ページが開かれているか確認する
   */
  shouldBeOpened() {
    I.seeCurrentUrlEquals('/book/new-release');
  },

  // テキスト確認
  async checkText(ckText) {
    await I.see(ckText);
    await I.wait(0.5);
  },

  // 要素確認
  async checkElement(ckElement) {
    await I.seeElement(ckElement);
    await I.wait(0.5);
  },

  // 日付のチェック
  async dateFormatCheck(iQ) {
    // 日付をチェックするための正規表現 条件：前後一致の"4桁.2桁.2桁"
    const format = /^\d{4}.\d{2}.\d{2}$/g;

    for (let i = 0; i < iQ; i++) {
      const checkData = await I.grabTextFrom(
        `//div[@class="newbook-box"][${i + 1}]/div[2]/div[2]/ul/li[1]/span[2]`
      );
      try {
        if (checkData.match(format)) {
          await I.see(checkData);
        }
      } catch (err) {
        console.log('エラー:' + err.message);
        throw new Error('形式が正しくありません。処理を終了します。');
      }
    }
  },
  // 価格のチェック
  async priceFormatCheck(iQ) {
    // 価格をチェックするための正規表現 条件：前後一致の"1桁,3桁円"
    const format = /^\d{1},\d{3}円$/;

    for (let i = 0; i < iQ; i++) {
      const checkData = await I.grabTextFrom(
        `//div[@class="newbook-box"][${i + 1}]/div[2]/div[2]/ul/li[2]/span[2]`
      );
      try {
        if (checkData.match(format)) {
          await I.see(checkData);
        }
      } catch (err) {
        console.log('エラー:' + err.message);
        throw new Error('形式が正しくありません。処理を終了します。');
      }
    }
  },

  // 表示件数チェック
  async numCheck(iQ, disRes) {
    try {
      if (iQ <= disRes) {
        console.log('条件を満たしています。');
        await I.wait(3);
      }
    } catch (err) {
      console.log('エラー：' + err.message);
      throw new Error('条件に合わないため終了します');
    }
  },
  // 発売日の昇順チェック
  async ascOrderCheck(iQ) {
    let year = false;
    let month = false;

    // 発売日の初期値
    const bookReleaseInit = await I.grabTextFrom(
      `//div[@class="newbook-box"][1]//span[2]`
    );
    // 発売日を年月日で分ける
    const arr = {
      year: bookReleaseInit.slice(0, 2),
      month: bookReleaseInit.slice(3, 5),
      day: bookReleaseInit.slice(6),
    };

    for (let i = 1; i < iQ; i++) {
      const bookRelease = await I.grabTextFrom(
        `//div[@class="newbook-box"][${i + 1}]//span[2]`
      );
      if (arr.year <= bookRelease.slice(0, 2)) {
        year = true;
      }
      if (year) {
        month = true;
      }
      if (year && month) {
        arr.year = bookRelease.slice(0, 2);
        arr.month = bookRelease.slice(3, 5);
        arr.day = bookRelease.slice(6);
      } else {
        console.log('昇順ではありません。処理を終了します');
        break;
      }
      console.log(arr.year + '年' + arr.month + '月' + arr.day + '日');

      year = false;
      month = false;
    }
  },
  // 書籍情報確認
  async booksInfoCheck() {
    // 書籍情報の数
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
    // 書籍の数
    const booksNumber = await I.grabNumberOfVisibleElements(
      `//div[@class="newbook-box"]`
    );
    // 書籍数5以下の処理
    if (booksNumber < 5) {
      await I.dontSeeElement('.pager');
    }

    // 1 2 3 最初 最後 それぞれ押下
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
