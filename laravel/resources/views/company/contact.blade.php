@extends('layouts.main')

@section('title','お問い合わせ内容の入力')

@section('content')
<x-contact.frame :step="1">
    @if ($errors->any())
    <ul class="contact-errors">
        @foreach ($errors->all() as $error)
        <li>{{ $error }}</li>
        @endforeach
    </ul>
    @endif

    <form action="{{ route('company.check') }}" method="post">
        @csrf
        <h3 class="page-subtitle">お客様の情報を入力してください</h3>
        <table>
            <tr>
                <th><label for="name">お名前</label> <span class="required-item">必須</span></th>
                <td><input type="text" id="name" name="name" value="{{ $inputs['name'] ?? '' }}" /></td>
            </tr>
            <tr>
                <th><label for="phone">電話番号</label></th>
                <td><input type="text" id="phone" name="phone" value="{{ $inputs['phone'] ?? '' }}" /></td>
            </tr>
            <tr>
                <th><label for="email">メールアドレス</label> <span class="required-item">必須</span></th>
                <td>
                    <input type="text" id="email" name="email" value="{{ $inputs['email'] ?? '' }}" />
                    <p class="contact-note">確認のためもう一度入力してください</p>
                    <input type="text" id="email-confirm" name="email-confirm" value="{{ $inputs['email-confirm'] ?? '' }}" />
                </td>
            </tr>
        </table>

        <h3 class="page-subtitle">お問い合せ内容を入力してください</h3>
        <table>
            <tr>
                <th><label for="title">タイトル</label> <span class="required-item">必須</span></th>
                <td><input type="text" id="title" name="title" value="{{ $inputs['title'] ?? '' }}" /></td>
            </tr>
            <tr>
                <th><label for="text">お問い合せ内容</label> <span class="required-item">必須</span></th>
                <td><textarea id="text" name="text">{{ $inputs['text'] ?? '' }}</textarea></td>
            </tr>
        </table>

        <div class="contact-actions">
            <input class="button-submit" type="submit" value="入力内容を確認する" />
        </div>
    </form>
</x-contact.frame>
@endsection
