<?php

namespace App\Http\Controllers;

class ContactController extends Controller
{
    public function contact()
    {
        return view('contact.contact');
    }

    public function check()
    {
        return view('contact.check');
    }

    public function send()
    {
        return view('contact.send');
    }
}
