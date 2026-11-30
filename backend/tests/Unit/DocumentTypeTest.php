<?php

namespace Tests\Unit;

use App\Support\DocumentType;
use League\MimeTypeDetection\FinfoMimeTypeDetector;
use PHPUnit\Framework\TestCase;
use ZipArchive;

class DocumentTypeTest extends TestCase
{
    /** @var list<string> */
    private array $files = [];

    protected function tearDown(): void
    {
        array_map(unlink(...), $this->files);

        parent::tearDown();
    }

    private function file(string $contents): string
    {
        $this->files[] = $path = tempnam(sys_get_temp_dir(), 'dok');
        file_put_contents($path, $contents);

        return $path;
    }

    /** @param list<string> $entries */
    private function zip(array $entries): string
    {
        $this->files[] = $path = tempnam(sys_get_temp_dir(), 'zip');
        $archive = new ZipArchive;
        $archive->open($path, ZipArchive::OVERWRITE);
        foreach ($entries as $entry) {
            $archive->addFromString($entry, '<a/>');
        }
        $archive->close();

        return $path;
    }

    /** Dikenali seperti saat diunggah: jenis dibaca dari isi file. */
    private function extension(string $path, string $name): ?string
    {
        $mime = (new FinfoMimeTypeDetector)->detectMimeTypeFromBuffer((string) file_get_contents($path)) ?: 'application/octet-stream';

        return DocumentType::extension($path, $mime, $name);
    }

    public function test_mengenali_dokumen_dari_isinya(): void
    {
        $this->assertSame('pdf', $this->extension($this->file("%PDF-1.4\n%%EOF\n"), 'a.pdf'));
        $this->assertSame('docx', $this->extension($this->zip(['[Content_Types].xml', 'word/document.xml']), 'a.docx'));
        // Urutan seperti ini dihasilkan sebagian pustaka dan terbaca sebagai ZIP biasa.
        $this->assertSame('xlsx', $this->extension($this->zip(['docProps/app.xml', 'xl/workbook.xml', '[Content_Types].xml']), 'a.xlsx'));
    }

    public function test_ekstensi_mengikuti_isi_bukan_nama(): void
    {
        $this->assertSame('pdf', $this->extension($this->file("%PDF-1.4\n%%EOF\n"), 'jahat.php'));
        $this->assertSame('xlsx', $this->extension($this->zip(['xl/workbook.xml']), 'a.docx'));
    }

    public function test_menolak_file_lain_walau_namanya_mirip_dokumen(): void
    {
        $this->assertNull($this->extension($this->zip(['catatan.txt']), 'a.docx'));
        $this->assertNull($this->extension($this->file("<?php echo 'x';"), 'a.pdf'));
        $this->assertNull($this->extension($this->file('<!doctype html><script>x()</script>'), 'a.doc'));
        $this->assertNull(DocumentType::extension($this->file('bukan office'), 'application/CDFV2', 'a.doc'));
    }

    public function test_menerima_format_office_lama(): void
    {
        $ole = $this->file("\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1".str_repeat("\x00", 504));

        $this->assertSame('xls', DocumentType::extension($ole, 'application/CDFV2', 'Data.XLS'));
        $this->assertNull(DocumentType::extension($ole, 'application/CDFV2', 'pemasang.msi'));
    }
}
