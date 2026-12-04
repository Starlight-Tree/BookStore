// ダークモード。/store/（React・Chakra UI）と同じ localStorage のキーを使うので、選んだ色は両方に効く。
// 選んでいなければ OS の設定に従う。<head> の中で読み込まれるので、描画の前に data-theme が決まる。
(function () {
    var KEY = 'chakra-ui-color-mode';
    var root = document.documentElement;
    var query = window.matchMedia('(prefers-color-scheme: dark)');

    function saved() {
        try {
            var value = localStorage.getItem(KEY);
            return value === 'dark' || value === 'light' ? value : null;
        } catch (e) {
            return null;
        }
    }

    function current() {
        return saved() || (query.matches ? 'dark' : 'light');
    }

    function apply(theme) {
        root.setAttribute('data-theme', theme || current());
        var button = document.getElementById('theme-toggle');
        if (button) {
            button.setAttribute('aria-pressed', root.getAttribute('data-theme') === 'dark' ? 'true' : 'false');
        }
    }

    apply();

    if (query.addEventListener) {
        query.addEventListener('change', function () { apply(); });
    } else if (query.addListener) {
        query.addListener(function () { apply(); });
    }
    window.addEventListener('storage', function () { apply(); }); // 別のタブや /store/ で変えたとき

    document.addEventListener('DOMContentLoaded', function () {
        var button = document.getElementById('theme-toggle');
        if (!button) {
            return;
        }
        apply(root.getAttribute('data-theme'));
        button.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem(KEY, next);
            } catch (e) {
                // 保存できなくても、このページの中では切り替わる
            }
            apply(next);
        });
    });
})();

$(function () {
    $('#order_rule').on("change", function () {
        const val = $(this).val();
        const url = new URL(location);
        url.searchParams.set("order_rule",val);
        window.location.href = url.toString();
    });
    $('[id^=limit]').on("change", function () {
        const val = $(this).val();
        const url = new URL(location);
        url.searchParams.set("limit",val);
        window.location.href = url.toString();
    });
});