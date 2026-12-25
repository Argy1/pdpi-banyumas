<?php

namespace Tests\Feature\Api;

use App\Enums\MessageStatus;
use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContactApiTest extends TestCase
{
    use RefreshDatabase;

    private const VALID = ['topic' => 'keanggotaan', 'name' => 'Pengunjung', 'email' => 'p@example.test', 'message' => 'Halo, saya ingin bertanya.'];

    public function test_pesan_tersimpan_sebagai_pesan_baru(): void
    {
        $this->postJson('/api/v1/contact', self::VALID)->assertCreated()->assertJsonPath('sent', true);

        $this->assertSame(MessageStatus::Unread, ContactMessage::query()->sole()->status);
    }

    public function test_pengunjung_tidak_bisa_mengatur_status(): void
    {
        $this->postJson('/api/v1/contact', [...self::VALID, 'status' => 'selesai'])->assertCreated();

        $this->assertSame(MessageStatus::Unread, ContactMessage::query()->sole()->status);
    }

    public function test_isian_salah_ditolak_dengan_pesan_indonesia(): void
    {
        $this->postJson('/api/v1/contact', ['topic' => 'lain', 'name' => 'ab', 'email' => 'bukan', 'message' => 'pendek'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['topic', 'name', 'email', 'message'])
            ->assertJsonPath('errors.email.0', 'Email harus berupa alamat email yang valid.');

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_robot_yang_mengisi_kolom_tersembunyi_diabaikan(): void
    {
        $this->postJson('/api/v1/contact', [...self::VALID, 'website' => 'https://spam.test'])->assertCreated();

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_pengiriman_dibatasi_lima_per_menit(): void
    {
        foreach (range(1, 5) as $i) {
            $this->postJson('/api/v1/contact', self::VALID)->assertCreated();
        }

        $this->postJson('/api/v1/contact', self::VALID)->assertTooManyRequests();
        $this->assertDatabaseCount('contact_messages', 5);
    }

    public function test_batas_dihitung_per_pengunjung(): void
    {
        $from = fn (string $ip) => $this->withServerVariables(['REMOTE_ADDR' => $ip])->postJson('/api/v1/contact', []);

        foreach (range(1, 5) as $_) {
            $from('203.0.113.10')->assertStatus(422);
        }

        $from('203.0.113.10')->assertStatus(429);
        $from('203.0.113.20')->assertStatus(422);
    }

    public function test_header_kiriman_pengunjung_tidak_bisa_mengakali_batas(): void
    {
        $from = fn (string $ip) => $this->withServerVariables(['REMOTE_ADDR' => '203.0.113.10'])
            ->withHeaders(['X-Forwarded-For' => $ip, 'x-vercel-forwarded-for' => $ip])
            ->postJson('/api/v1/contact', []);

        foreach (range(1, 5) as $i) {
            $from("203.0.113.{$i}")->assertStatus(422);
        }

        $from('203.0.113.99')->assertStatus(429);
    }
}
