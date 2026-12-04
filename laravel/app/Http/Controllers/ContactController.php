<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function contact()
    {
        return view('company.contact');
    }

    public function check(Request $request)
    {
        $inputs = $request->validate($this->rules() + ['email-confirm' => 'required|same:email']);

        return view('company.check', ['inputs' => $inputs]);
    }

    public function send(Request $request)
    {
        $inputs = $request->validate($this->rules());

        // contacts.phone は NOT NULL。電話番号は任意なので、空なら空文字で保存する
        Contact::create(array_merge($inputs, ['phone' => $inputs['phone'] ?? '']));

        return view('company.send');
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
