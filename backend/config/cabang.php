<?php

return [
    /*
    | File JSON berisi data resmi cabang untuk perintah `php artisan cabang:impor`.
    | Berisi nama dan nomor pribadi, jadi disimpan di luar git.
    */
    'data_file' => env('CABANG_DATA_FILE', base_path('../data-banyumas/banyumas.json')),
];
