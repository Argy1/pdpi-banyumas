<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Testing\PendingCommand;
use Tests\TestCase;

class CreateAdminTest extends TestCase
{
    use RefreshDatabase;

    // Nilai rekaan khusus test.
    private const PASSWORD = 'kata-sandi-uji-123';

    private function answer(PendingCommand $command, string $email, string $password, ?string $repeat = null): PendingCommand
    {
        return $command
            ->expectsQuestion('Nama admin', 'Admin Uji')
            ->expectsQuestion('Email admin', $email)
            ->expectsQuestion('Password (minimal 12 karakter)', $password)
            ->expectsQuestion('Ulangi password', $repeat ?? $password);
    }

    public function test_membuat_akun_admin_dengan_password_tersandi(): void
    {
        $this->answer($this->artisan('admin:buat'), 'admin@example.test', self::PASSWORD)->assertSuccessful();

        $admin = User::query()->sole();
        $this->assertSame('admin@example.test', $admin->email);
        $this->assertNotSame(self::PASSWORD, $admin->password);
        $this->assertTrue(Hash::check(self::PASSWORD, $admin->password));
    }

    public function test_hanya_memperbarui_akun_yang_ada_setelah_dikonfirmasi(): void
    {
        User::factory()->create(['email' => 'lama@example.test']);

        $command = $this->artisan('admin:buat')
            ->expectsConfirmation('Akun admin sudah ada (lama@example.test). Perbarui akun ini?', 'yes');
        // run() eksplisit: selama $command masih dipegang, perintahnya belum dijalankan.
        $this->answer($command, 'baru@example.test', self::PASSWORD)->assertSuccessful()->run();

        $this->assertSame('baru@example.test', User::query()->sole()->email);
    }

    public function test_tidak_mengubah_apa_pun_bila_ditolak(): void
    {
        $admin = User::factory()->create(['email' => 'lama@example.test']);

        $this->artisan('admin:buat')
            ->expectsConfirmation('Akun admin sudah ada (lama@example.test). Perbarui akun ini?', 'no')
            ->assertSuccessful();

        $this->assertSame($admin->password, User::query()->sole()->password);
    }

    public function test_menolak_password_pendek(): void
    {
        $this->answer($this->artisan('admin:buat'), 'admin@example.test', 'pendek')
            ->expectsOutput('Password minimal 12 karakter.')
            ->assertFailed();

        $this->assertDatabaseCount('users', 0);
    }

    public function test_menolak_ulangan_password_yang_berbeda(): void
    {
        $this->answer($this->artisan('admin:buat'), 'admin@example.test', self::PASSWORD, self::PASSWORD.'x')
            ->expectsOutput('Ulangan password tidak sama.')
            ->assertFailed();

        $this->assertDatabaseCount('users', 0);
    }

    public function test_menolak_dijalankan_tanpa_interaksi(): void
    {
        $this->artisan('admin:buat', ['--no-interaction' => true])->assertFailed();

        $this->assertDatabaseCount('users', 0);
    }
}
