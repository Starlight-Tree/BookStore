<?php

namespace Database\Factories;

use App\Models\Book;
use Illuminate\Database\Eloquent\Factories\Factory;

class BookFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Book::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        $release_date = $this->faker->dateTimeBetween('-1 year', '+2 month');

        return [
            'publisher_no' => 2,
            'name' => $this->faker->streetName . ' ' . $this->faker->numberBetween(1, 12) . '月号',
            'release_date' => $release_date,
            'public_status' => 1,
            'public_date' => $this->faker->dateTimeBetween('-2 years', 'now'),
            'price' => $this->faker->randomNumber(2, true) * 100,
            'isbn' => $this->faker->isbn13(),
            'content' => $this->faker->realText(250),
            'image' => '/web/img/uploads/book/book' . $this->faker->numberBetween(1, 6) . '.jpg',
            'book_size_no' => $this->faker->randomNumber(1, true),
            'page' => $this->faker->numberBetween(80, 480),
            // 在庫状況: 未刊（発売日が先）は 4「未刊・予約受付中」。刊行済みは 1「在庫あり」が多め
            'stock_status_no' => $release_date > now() ? 4 : $this->faker->randomElement([1, 1, 1, 1, 2, 3]),
            // トップの「おすすめ」に出す本（およそ 1 割）
            'recommend_status' => $this->faker->boolean(10) ? 1 : null,
        ];
    }
}
