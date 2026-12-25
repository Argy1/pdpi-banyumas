<?php

return [
    // Halaman utama hasil build React, diisi oleh "npm run pasang" di folder frontend.
    'template' => env('WEB_TEMPLATE', resource_path('web/index.html')),

    // Alamat web publik bila berbeda dari alamat server ini (misalnya bila ada proxy di depannya).
    'public_url' => env('WEB_URL'),
];
