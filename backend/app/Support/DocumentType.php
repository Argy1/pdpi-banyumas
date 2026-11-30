<?php

namespace App\Support;

use ZipArchive;

/**
 * Menentukan jenis dokumen dari isinya. Diperlukan karena sebagian file Word dan Excel
 * yang sah (misalnya hasil ekspor aplikasi non-Microsoft) terbaca sebagai ZIP biasa.
 */
class DocumentType
{
    private const OPEN_XML = [
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/zip',
    ];

    /** Format Office lama. Jenis umumnya dibedakan lewat nama file. */
    private const LEGACY_GENERIC = ['application/CDFV2', 'application/vnd.ms-office', 'application/x-ole-storage'];

    private const OLE_SIGNATURE = "\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1";

    /** @return list<string> */
    public static function mimeTypes(): array
    {
        return [
            'application/pdf',
            'application/msword',
            'application/vnd.ms-excel',
            ...self::OPEN_XML,
            ...self::LEGACY_GENERIC,
        ];
    }

    /** Ekstensi yang benar untuk file ini, atau null bila bukan PDF, Word, atau Excel. */
    public static function extension(string $path, string $mimeType, string $originalName): ?string
    {
        if (in_array($mimeType, self::OPEN_XML, true)) {
            return self::fromArchive($path);
        }

        if (in_array($mimeType, self::LEGACY_GENERIC, true)) {
            $extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
            $isOle = file_get_contents($path, false, null, 0, 8) === self::OLE_SIGNATURE;

            return $isOle && in_array($extension, ['doc', 'xls'], true) ? $extension : null;
        }

        return match ($mimeType) {
            'application/pdf' => 'pdf',
            'application/msword' => 'doc',
            'application/vnd.ms-excel' => 'xls',
            default => null,
        };
    }

    private static function fromArchive(string $path): ?string
    {
        $archive = new ZipArchive;

        if ($archive->open($path, ZipArchive::RDONLY) !== true) {
            return null;
        }

        $extension = match (true) {
            $archive->locateName('word/document.xml') !== false => 'docx',
            $archive->locateName('xl/workbook.xml') !== false => 'xlsx',
            default => null,
        };
        $archive->close();

        return $extension;
    }
}
