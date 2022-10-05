Feature("書誌検索サイト トップページ見本");

Scenario("初期表示", async ({ exampleTopPage }) => {
  // __`トップ画面を表示`;
  await exampleTopPage.open();
})
  .tag("@000000001")
  .tag("No.1")
  .tag("@kensaku");

Scenario("ヘッダー ー ロゴ画像", async ({ exampleTopPage }) => {
  // __`ヘッダーのロゴを確認`;
  await exampleTopPage.open();
  await exampleTopPage.checkElement(`//*[@id="Hd"]/div[1]/h1/a/img`);
})
  .tag("@000000002")
  .tag("No.2")
  .tag("@kensaku");

// Scenario("ヘッダー ー ロゴ画像の下の文章", async ({ exampleTopPage }) => {
//   // __`ヘッダーのロゴの下の文章を確認`;
//   await exampleTopPage.open();
//   await exampleTopPage.checkElement(".hd-logo-p");
// })
//   .tag("@000000003")
//   .tag("No.3")
//   .tag("@kensaku");

Scenario("ヘッダー ー ハイパーリンク", async ({ exampleTopPage }) => {
  var datas = new Array(
    `//*[@id="Hd"]/div[1]/h1/a/img`,
    "TOP",
    "新刊情報",
    "書籍情報",
    "お知らせ"
  );

  await exampleTopPage.open();
  // 各ページの遷移
  for (let element of datas) {
    await exampleTopPage.elementOnClick(element);
  }
})
  .tag("@000000004")
  .tag("No.4")
  .tag("No.5")
  .tag("No.6")
  .tag("No.7")
  .tag("No.8")
  .tag("No.9")
  .tag("No.10")
  .tag("No.11")
  .tag("@kensaku");

Scenario("ヘッダー ー 検索ボックス", async ({ exampleTopPage }) => {
  const ch_element = `//*[@id="Hd"]/div[3]/form/div`;
  const cl_element = `//*[@id="Hd"]/div[3]/form/div/input[2]`;
  // __`トップ画面を表示`;
  await exampleTopPage.open();
  // 検索ボックスに何も入力せず虫眼鏡ボタンを押下
  await exampleTopPage.search(ch_element, null, cl_element);
})
  .tag("@000000005")
  .tag("No.12")
  .tag("No.13")
  .tag("No.14")
  .tag("@kensaku");

// 検索ボックスにフリーワードを入力。該当するデータあり
Scenario("ヘッダー ー 検索ボックス", async ({ exampleTopPage }) => {
  const search_word = "高橋町 3月号";
  const ch_element = `//*[@id="Hd"]/div[3]/form/div`;
  const cl_element = `//*[@id="Hd"]/div[3]/form/div/input[2]`;
  // __`トップ画面を表示`;
  await exampleTopPage.open();
  // __`検索ボックスに値入力後虫眼鏡ボタン押下`
  await exampleTopPage.search(ch_element, search_word, cl_element);
})
  .tag("@000000006")
  .tag("No.12")
  .tag("No.13")
  .tag("No.15")
  .tag("@kensaku");

// 検索ボックスにフリーワードを入力。該当するデータなし
Scenario("ヘッダー ー 検索ボックス", async ({ I, exampleTopPage }) => {
  const search_word = "hogehoge";
  const ch_element = `//*[@id="Hd"]/div[3]/form/div`;
  const cl_element = `//*[@id="Hd"]/div[3]/form/div/input[2]`;
  // __`トップ画面を表示`;
  await exampleTopPage.open();
  // __`検索ボックスに値入力後虫眼鏡ボタン押下`
  await exampleTopPage.search(ch_element, search_word, cl_element);
  await I.waitForText("該当する商品が見つかりませんでした", 5);
})
  .tag("@000000007")
  .tag("No.12")
  .tag("No.13")
  .tag("No.16")
  .tag("@kensaku");

// No17, No18 自動化対象外

Scenario("新刊情報", async ({ exampleTopPage }) => {
  const scroll_item = '//h2[contains(text(), "新刊情報")]';
  const ch_text = "新刊情報";
  const book_details_number = 1;
  await exampleTopPage.open();
  await exampleTopPage.pageScroll(scroll_item);
  await exampleTopPage.checkText(ch_text);
  await exampleTopPage.bookDetails(book_details_number);
})
  .tag("@000000008")
  .tag("No19")
  .tag("No20")
  .tag("@kensaku");

Scenario("当月の新刊情報 ー 当月の新刊情報一覧", async ({ exampleTopPage }) => {
  const scroll_item = '//h2[contains(text(), "新刊情報")]';
  const ch_text = "新刊情報一覧→";
  const cl_element = `//*[@class="headline__button"][contains(text(), "新刊情報一覧→")]`;

  await exampleTopPage.open();
  await exampleTopPage.pageScroll(scroll_item);
  await exampleTopPage.checkText(ch_text);
  await exampleTopPage.elementOnClick(cl_element);
})
  .tag("@000000009")
  .tag("No21")
  .tag("@kensaku");

Scenario("翌月の刊行予定", async ({ exampleTopPage }) => {
  const scroll_item = '//h2[contains(text(), "刊行予定")]';
  const ch_text = "刊行予定";
  const book_details_number = 2;

  await exampleTopPage.open();
  await exampleTopPage.pageScroll(scroll_item);
  await exampleTopPage.checkText(ch_text);
  await exampleTopPage.bookDetails(book_details_number);
})
  .tag("@000000010")
  .tag("No22")
  .tag("No23")
  .tag("@kensaku");

Scenario("お知らせ ー 表示内容", async ({ I, exampleTopPage }) => {
  const scroll_item = `//div[@class="information"]`;
  await exampleTopPage.open();
  await exampleTopPage.pageScroll(scroll_item);

  // お知らせが5件表示されているかどうか確認。OKならスクロールで一番上に戻る
  if (
    (await I.grabNumberOfVisibleElements(
      `//div[@class="information"]/ul/li`
    )) == 5
  ) {
    await I.scrollPageToTop();
    await I.wait(3);
  }
})
  .tag("@000000011")
  .tag("No24")
  .tag("@kensaku");

Scenario("お知らせ ー ハイパーリンク", async ({ exampleTopPage }) => {
  const scroll_item = `//div[@class="information"]`;
  const ch_text = "お知らせ一覧→";
  const cl_element_1 = `//div[@class="information"]/ul/li[2]/a`;
  const cl_element_2 = `//*[@class="headline__button"][contains(text(), "お知らせ一覧→")]`;

  //お知らせ文章押下
  await exampleTopPage.open();
  await exampleTopPage.pageScroll(scroll_item);
  await exampleTopPage.elementOnClick(cl_element_1);
  //右側の「お知らせ一覧→」ボタンを押下
  await exampleTopPage.open();
  await exampleTopPage.pageScroll(scroll_item);
  await exampleTopPage.checkText(ch_text);
  await exampleTopPage.elementOnClick(cl_element_2);
})
  .tag("@000000012")
  .tag("No25")
  .tag("No26")
  .tag("@kensaku");

Scenario("フッター ー ロゴなど", async ({ exampleTopPage }) => {
  const scroll_item = "footer";
  await exampleTopPage.open();
  await exampleTopPage.pageScroll(scroll_item);
  await exampleTopPage.checkElement(`//footer//img`);
  await exampleTopPage.checkText("〒100-0014 東京都千代田区永田町1丁目7-1");
})
  .tag("@000000013")
  .tag("No27")
  .tag("@kensaku");

Scenario("フッター ー ハイパーリンク", async ({ exampleTopPage }) => {
  const scroll_item = "footer";
  let datas = new Array(
    "採用情報",
    "プライバシーポリシー",
    "会社概要",
    "お問い合わせ"
  );

  await exampleTopPage.open();

  // フッターにあるリンクを押下→ページ遷移→TOPページに遷移の繰り返し
  for (let element of datas) {
    await exampleTopPage.pageScroll(scroll_item);
    await exampleTopPage.elementOnClick(element);
    await exampleTopPage.open();
  }
})
  .tag("@000000014")
  .tag("No28")
  .tag("No29")
  .tag("No30")
  .tag("No31")
  .tag("No32")
  .tag("@kensaku");

Scenario("フッター ー コピーライト", async ({ exampleTopPage }) => {
  const scroll_item = "footer";
  await exampleTopPage.open();
  await exampleTopPage.pageScroll(scroll_item);
  await exampleTopPage.checkText("© BOOK STORE All Rights Reserved");
})
  .tag("@000000015")
  .tag("No33")
  .tag("@kensaku");
