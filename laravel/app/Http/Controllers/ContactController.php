<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    public function contact()
    {
        return view('company.contact', ['inputs' => []]);
    }

    public function check(Request $request)
    {
        $validator = Validator::make($request->all(), $this->rules() + ['email-confirm' => 'required|same:email']);
        if ($validator->fails()) {
            return $this->formWithErrors($request, $validator);
        }

        return view('company.check', ['inputs' => $validator->validated()]);
    }

    public function send(Request $request)
    {
        $validator = Validator::make($request->all(), $this->rules());
        if ($validator->fails()) {
            return $this->formWithErrors($request, $validator);
        }
        $inputs = $validator->validated();

        // contacts.phone は NOT NULL。電話番号は任意なので、空なら空文字で保存する
        Contact::create(array_merge($inputs, ['phone' => $inputs['phone'] ?? '']));

        return view('company.send');
    }

    // エラーのときは、前の画面へ redirect せず、入力画面をその場で描く。redirect すると入力がセッションに入り、
    // Cookie のセッション（本番）では、長い本文が Cookie の上限（約 4KB）を超えて、エラーごと消えるため
    private function formWithErrors(Request $request, $validator)
    {
        $inputs = array_filter($request->only(['name', 'phone', 'email', 'email-confirm', 'title', 'text']), 'is_string');

        return response(view('company.contact', ['inputs' => $inputs])->withErrors($validator), 422);
    }

    private function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:255',
            'email' => 'required|email|max:255',
            'title' => 'required|string|max:255',
            'text' => 'required|string|max:5000',
        ];
    }
}
