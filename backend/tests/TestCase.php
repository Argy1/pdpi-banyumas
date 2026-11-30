<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use RuntimeException;

abstract class TestCase extends BaseTestCase
{
    /**
     * Test mengosongkan database yang dipakainya. Pengaman ini berjalan sebelum itu terjadi,
     * termasuk bila konfigurasi sedang di-cache sehingga pengaturan phpunit.xml diabaikan.
     */
    protected function setUpTraits()
    {
        $database = (string) config('database.connections.'.config('database.default').'.database');

        if ($database !== ':memory:' && ! str_ends_with($database, '_uji')) {
            throw new RuntimeException("Test dibatalkan: database \"{$database}\" bukan database uji.");
        }

        return parent::setUpTraits();
    }
}
