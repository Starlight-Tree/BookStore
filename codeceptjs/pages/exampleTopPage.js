const { I } = inject();

module.exports = {
  // トップページを開く
  async open() {
    await I.amOnPage("/");
    await I.wait(1);
  },
  // 要素の確認
  async checkElement(element) {
    await I.seeElement(element);
    await I.wait(3);
  },
  // テキストの確認
  async checkText(element) {
    await I.see(element);
    await I.wait(2);
  },
  // 要素クリック
  async elementOnClick(element) {
    await I.click(element);
    await I.wait(3);
  },

  // 検索
  async search(ch_element, keyword, cl_element) {
    // キーワードの有無により変化
    if (keyword != null) {
      await this.checkElement(ch_element);
      await I.seeElement(
        "//input[@placeholder='書籍タイトル・著者名など入力']"
      );
      await I.fillField("keyword", keyword);
      await I.wait(3);
      await this.elementOnClick(cl_element);
    } else {
      await this.checkElement(ch_element);
      await I.seeElement(
        "//input[@placeholder='書籍タイトル・著者名など入力']"
      );
      await this.elementOnClick(cl_element);
    }
  },
  // ページ内スクロール
  async pageScroll(element) {
    await I.scrollTo(element);
    I.wait(3);
  },
  // 書籍の詳細情報確認
  async bookDetails(id) {
    // 書籍下の発行年月日・金額の確認
    await this.checkElement(
      `//*[@class="books-single"][${id}]/div[1]/div[3]/ul/li[1]/span[2]`,
      `//*[@class="books-single"][${id}]/div[1]/div[3]/ul/li[2]/span[2]`
    );
    // 書籍画像押下
    await this.elementOnClick(
      `//div[@class="books-single"][${id}]/div[1]/div[1]/p/a`
    );
  },
};
