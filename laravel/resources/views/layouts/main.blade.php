<!DOCTYPE HTML>
<html lang="ja" >
<head>
<meta charset="utf-8">
<meta name="keywords" content="">
<meta name="description" content="">
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=1">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="{{ asset('favicon.ico') }}">
<link href="https://unpkg.com/ress@6.0.0/dist/ress.min.css" rel="stylesheet"/>
<link rel="stylesheet" type="text/css" media="screen and (min-width:961px),print" href="{{ asset('css/style_pc.css') }}">
<link rel="stylesheet" type="text/css" media="screen and (max-width:960px)" href="{{ asset('css/style_sp.css') }}">
<link rel="stylesheet" type="text/css" media="screen,print" href="{{ asset('css/style.css') }}">
<script type="text/javascript" src="https://code.jquery.com/jquery-3.4.1.min.js"></script>
<script src="https://unpkg.com/alpinejs@3.17.6/dist/cdn.min.js" defer></script>
<script type="text/javascript" src="{{ asset('js/common.js') }}"></script>
@hasSection ('title')
<title>@yield('title') | Starlight Books</title>
@else
<title>Starlight Books</title>
@endif

<link rel="stylesheet" href="{{ asset('css/inc_index.css') }}">

<script src="https://cdn.jsdelivr.net/npm/slick-carousel@1/slick/slick.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/slick-carousel@1/slick/slick.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/slick-carousel@1/slick/slick-theme.min.css">
<script>
$(function(){
    $('.slider').slick({
        variableWidth :true,
        centerMode: true,
        dots:true,
        focusOnSelect:true,
        autoplay: true,
    });
});
</script>
</head>

<body>
    @hasSection ('header_simple')
    <x-header :simple="true" />
    @else
    <x-header />
    @endif
    @yield('content')
    <x-footer />
</body>
</html>
