<?php

namespace Database\Seeders;

use App\Consts\CompanyConsts;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

// 会社情報（会社概要・プライバシーポリシー・採用情報）の学習用ダミーデータ。何度流しても同じ内容になる。
class CompanyTableSeeder extends Seeder
{
    public function run()
    {
        $now = now();

        $rows = [
            CompanyConsts::COMPANY_NO_ABOUT => [
                'name' => '会社概要',
                'value' => "Starlight Books は、書籍の検索・閲覧を学習するための架空の EC サイトです。\n"
                    . "掲載している書籍・お知らせ・会社情報は、すべて学習用のダミーデータです。",
            ],
            CompanyConsts::COMPANY_NO_PRIVACY => [
                'name' => 'プライバシーポリシー',
                'value' => "このサイトは学習用の架空のサイトです。\n"
                    . "お問い合わせフォームに入力された内容は、学習用のデータベースに保存されるだけで、第三者へ提供されることはありません。",
            ],
            CompanyConsts::COMPANY_NO_RECRUIT => [
                'name' => '採用情報',
                'value' => "現在、募集している職種はありません。\n"
                    . "このページは学習用のダミーデータです。",
            ],
        ];

        foreach ($rows as $companyNo => $row) {
            DB::table('company')->updateOrInsert(
                ['company_no' => $companyNo],
                [
                    'publisher_no' => 2,
                    'company_category_no' => 1,
                    'name' => $row['name'],
                    'value' => $row['value'],
                    'public_status' => 1,
                    'public_date' => $now->copy()->subDay(),
                    'c_stamp' => $now,
                ]
            );
        }
    }
}
