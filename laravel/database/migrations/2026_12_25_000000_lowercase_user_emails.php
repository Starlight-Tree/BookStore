<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class LowercaseUserEmails extends Migration
{
    /**
     * 会員のメールアドレスを小文字にそろえる。アプリは、小文字にした値で保存・照合する（LowercaseEmail・User）。
     *
     * @return void
     */
    public function up()
    {
        // 確かめてから書き換えるまでの間に、登録やメールの変更が入らないようにする（この migration のトランザクションの間だけ）
        DB::statement('LOCK TABLE users IN SHARE ROW EXCLUSIVE MODE');

        $emails = DB::table('users')->pluck('email', 'id');
        $lowered = $emails->map(fn ($email) => Str::lower($email));

        // どちらの会員を残すかは決められないので、止める。ログに残るので、アドレスは出さない
        $collisions = $lowered->countBy()->filter(fn ($count) => $count > 1)->sum();
        if ($collisions > 0) {
            throw new RuntimeException(
                "メールアドレスを小文字にそろえると、ほかの会員と重複する会員が {$collisions} 件あります。何も変えていません。重複を解消してから、もう一度 migrate を流してください。"
            );
        }

        foreach ($lowered->diffAssoc($emails) as $id => $email) {
            DB::table('users')->where('id', $id)->update(['email' => $email]);
        }
    }

    /**
     * 何もしない。登録したときの大文字・小文字は残していないので、元の表記には戻せない。
     *
     * @return void
     */
    public function down()
    {
    }
}
