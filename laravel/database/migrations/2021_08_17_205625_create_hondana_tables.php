<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class CreateHondanaTables extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        // ローカルの postgres は、最初の起動で同じ SQL を読み込んでいる。作り直すとデータが消えるので、表があれば何もしない
        if (Schema::hasTable('book')) {
            return;
        }

        // initdb/ の SQL（PostgreSQL 用）を、ファイル名の順に流す。複数行の文を壊さないよう、行を連結しない。
        foreach (glob(__DIR__.'/../initdb/*.sql') as $file) {
            DB::unprepared(file_get_contents($file));
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
    }
}
