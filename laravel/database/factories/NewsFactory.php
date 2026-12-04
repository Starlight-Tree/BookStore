<?php

namespace Database\Factories;

use App\Consts\NewsConsts;
use App\Models\News;
use Illuminate\Database\Eloquent\Factories\Factory;

class NewsFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = News::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'publisher_no' => 2,
            'news_category_no' => $this->faker->numberBetween(2, 3),
            'name' => $this->faker->randomElement(self::TITLES),
            'value' => $this->faker->realText(700),
            'public_status' => 1,
            'public_date' => $this->faker->dateTimeBetween('-2 years', 'now'),
        ];
    }

    /** ブログ記事にする（news_category_no = ブログ）。 */
    public function blog(): static
    {
        return $this->state(fn () => [
            'news_category_no' => NewsConsts::BLOG_CATEGORY_NO,
            'name' => $this->faker->randomElement(self::BLOG_TITLES),
        ]);
    }

    /** お知らせの題（架空）。 */
    private const TITLES = [
        '新刊の刊行が決定しました',
        '年末年始の営業についてのお知らせ',
        '春の読書フェアを開催します',
        '夏の読書キャンペーンが始まりました',
        '秋の文庫フェアを開催します',
        '冬のおすすめ本を公開しました',
        '著者サイン会を開催します',
        '電子書籍の取り扱いを始めました',
        '重版が決定しました',
        'サイトのメンテナンスのお知らせ',
        '配送についてのお知らせ',
        '送料無料キャンペーンのお知らせ',
        '会員登録の特典についてのお知らせ',
        'ブックカバーのプレゼントを実施します',
        '書籍検索の機能を改善しました',
        '新しい連載を始めました',
        '絵本コーナーを新設しました',
        '店長のおすすめ本を更新しました',
        'レビューの投稿を受け付けています',
        '読者アンケートへのご協力のお願い',
    ];

    /** ブログ記事の題（架空）。 */
    private const BLOG_TITLES = [
        '今月の本棚から',
        '店長が読んだ本の話',
        '夜に読みたい一冊',
        '雨の日の読書',
        '本のある暮らし',
        '新刊をひとあし先に紹介します',
        'スタッフのおすすめ本',
        '星の見える丘で読む本',
        '旅のお供にしたい本',
        '本屋の仕事のはなし',
        'はじめての読書ノート',
        '積んだ本を減らす方法',
    ];
}
