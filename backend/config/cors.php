<?php

return [
    // Web publik, API, dan panel berada di satu domain, jadi situs lain tidak perlu diberi akses.
    // Daftar kosong berarti tidak ada header CORS: browser menolak panggilan dari domain lain.
    'paths' => [],
];
