<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\Contact;

class ContactController extends Controller
{
    public function contact()
    {
        return view('company.contact');
    }

    public function check(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'phone' => 'nullable',
            'email' => 'required',
            'title' => 'required',
            'text' => 'required',
        ]);
        $inputs = $request->all();
        return view('company.check', [ 'inputs' => $inputs]);
    }

    public function send(Request $request)
    {
        $inputs = $request->all();
        $contact = Contact::create([
            'name' => $inputs['name'],
            'phone' => $inputs['phone'],
            'email' => $inputs['email'],
            'title' => $inputs['title'],
            'text' => $inputs['text']
        ]);
        return view('company.send');
    }
}
