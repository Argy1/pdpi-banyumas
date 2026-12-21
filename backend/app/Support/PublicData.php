<?php

namespace App\Support;

use App\Models\Document;
use App\Models\Event;
use App\Models\Gallery;
use App\Models\ManagementPeriod;
use App\Models\News;
use App\Models\Partner;
use App\Models\Popup;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\Slide;
use App\Models\Stat;
use App\Models\YoungMember;
use Illuminate\Support\Facades\Storage;

/**
 * Satu-satunya tempat data diubah menjadi JSON untuk web publik. Hanya kolom yang
 * disebut di sini yang keluar, sehingga data tertutup tidak ikut terkirim.
 */
class PublicData
{
    /** Alamat file publik tanpa nama domain, supaya berlaku di domain mana pun. */
    public static function fileUrl(?string $path): ?string
    {
        if (blank($path)) {
            return null;
        }

        return parse_url(Storage::disk('public')->url($path), PHP_URL_PATH);
    }

    /** @return array<string, mixed> */
    public static function settings(SiteSetting $s): array
    {
        $showContact = $s->show_contact_person && filled($s->contact_person_phone);

        return [
            'name' => $s->name,
            'shortName' => $s->short_name,
            'englishName' => $s->english_name,
            'tagline' => $s->tagline,
            'foundedYear' => $s->founded_year,
            'coverageArea' => $s->coverage_area,
            'address' => $s->address,
            'postalCode' => $s->postal_code,
            'mapsUrl' => $s->maps_url,
            'email' => $s->email,
            'phone' => $s->phone,
            'whatsapp' => $s->whatsapp,
            'serviceHours' => $s->service_hours,
            // Nomor perorangan hanya dikirim bila admin mengizinkannya.
            'contactPerson' => $showContact ? ['name' => $s->contact_person_name, 'phone' => $s->contact_person_phone] : null,
            'social' => [
                'instagram' => $s->instagram_url,
                'facebook' => $s->facebook_url,
                'youtube' => $s->youtube_url,
                'x' => $s->x_url,
            ],
            'membershipUrl' => $s->membership_url,
            'directoryUrl' => $s->directory_url,
            // Foto kepala halaman, juga layar pertama beranda selama slider kosong.
            'hero' => [
                'imageUrl' => self::fileUrl($s->hero_image_path),
                'credit' => $s->hero_credit,
            ],
            'logoUrl' => self::fileUrl($s->logo_path),
            'chairman' => [
                'name' => $s->chairman_name ?: self::chairmanFromPeriod(),
                'photoUrl' => self::fileUrl($s->chairman_photo_path),
                'greetingTitle' => $s->chairman_greeting_title,
                'greeting' => $s->chairman_greeting,
                'quote' => $s->chairman_quote,
            ],
            'history' => $s->history,
            'vision' => $s->vision,
            'mission' => array_values($s->mission ?? []),
            'mars' => [
                'audioUrl' => self::fileUrl($s->mars_audio_path),
                'scoreUrl' => self::fileUrl($s->mars_score_path),
            ],
        ];
    }

    /** @return array<string, mixed>|null */
    public static function management(?ManagementPeriod $period): ?array
    {
        if (! $period) {
            return null;
        }

        return [
            'label' => $period->label,
            'startYear' => $period->start_year,
            'endYear' => $period->end_year,
            'decreeNumber' => $period->decree_number,
            'decreeIssuer' => $period->decree_issuer,
            'decreeDate' => $period->decree_date?->toDateString(),
            'decreeUrl' => $period->decree_is_public && $period->decree_path ? '/api/v1/management/decree' : null,
            'uniqueMembers' => $period->uniqueMemberCount(),
            'members' => $period->members->map(fn ($member): array => [
                'id' => $member->id,
                'name' => $member->name,
                'position' => $member->position,
                'division' => $member->division,
                'photoUrl' => self::fileUrl($member->photo_path),
            ])->all(),
        ];
    }

    /** @return array<string, mixed> */
    public static function event(Event $event, bool $withDescription = false): array
    {
        $status = $event->effectiveRegistrationStatus();

        return [
            'slug' => $event->slug,
            'title' => $event->title,
            'category' => $event->category->value,
            'categoryLabel' => $event->category->getLabel(),
            'format' => $event->format->value,
            'formatLabel' => $event->format->getLabel(),
            'city' => $event->city,
            'venue' => $event->venue,
            'startsAt' => $event->starts_at->toIso8601String(),
            'endsAt' => $event->ends_at?->toIso8601String(),
            'quota' => $event->quota,
            'skp' => $event->skp === null ? null : (float) $event->skp,
            'posterUrl' => self::fileUrl($event->poster_path),
            'hasEnded' => $event->hasEnded(),
            'registrationStatus' => $status->value,
            'registrationLabel' => $status->getLabel(),
            'registrationUrl' => $status->value === 'closed' ? null : $event->registration_url,
            ...($withDescription ? ['description' => $event->description] : []),
        ];
    }

    /** @return array<string, mixed> */
    public static function news(News $news, bool $withBody = false): array
    {
        return [
            'slug' => $news->slug,
            'title' => $news->title,
            'category' => $news->category->value,
            'categoryLabel' => $news->category->getLabel(),
            'excerpt' => $news->excerpt ?: str(html_entity_decode(strip_tags(str_replace('<', ' <', $news->body))))->squish()->limit(160)->toString(),
            'coverUrl' => self::fileUrl($news->cover_path),
            'author' => $news->author,
            'publishedAt' => $news->published_at?->toIso8601String(),
            ...($withBody ? ['bodyHtml' => HtmlCleaner::clean($news->body)] : []),
        ];
    }

    /** @return array<string, mixed> */
    public static function document(Document $document): array
    {
        return [
            'id' => $document->id,
            'title' => $document->title,
            'category' => $document->category->value,
            'categoryLabel' => $document->category->getLabel(),
            'fileType' => $document->file_type,
            'fileSize' => $document->file_size,
            'version' => $document->version,
            'date' => ($document->document_date ?? $document->created_at)->toDateString(),
            'downloadUrl' => "/api/v1/documents/{$document->id}/download",
        ];
    }

    /** @return array<string, mixed> */
    public static function program(Program $program): array
    {
        return [
            'id' => $program->id,
            'title' => $program->title,
            'pillar' => $program->pillar->value,
            'status' => $program->status->value,
            'statusLabel' => $program->status->getLabel(),
            'output' => $program->output,
            'outcome' => $program->outcome,
            'beneficiary' => $program->beneficiary,
        ];
    }

    /** @return array<string, mixed> */
    public static function youngMember(YoungMember $member): array
    {
        return [
            'id' => $member->id,
            'name' => $member->name,
            'undergraduateSchool' => $member->undergraduate_school,
            'ppdsStartedOn' => $member->ppds_started_on?->toDateString(),
            'photoUrl' => self::fileUrl($member->photo_path),
        ];
    }

    /** @return array<string, mixed> */
    public static function gallery(Gallery $gallery): array
    {
        $photos = array_map(fn (string $path): ?string => self::fileUrl($path), $gallery->photoPaths());

        return [
            'id' => $gallery->id,
            'title' => $gallery->title,
            'category' => $gallery->category,
            // Sampul album = foto pertama; `photos` memuat semua foto sesuai urutan.
            'imageUrl' => $photos[0] ?? null,
            'photos' => $photos,
            'takenOn' => $gallery->taken_on?->toDateString(),
        ];
    }

    /** @return array<string, mixed> */
    public static function partner(Partner $partner): array
    {
        return [
            'id' => $partner->id,
            'name' => $partner->name,
            'abbreviation' => $partner->abbreviation,
            'logoUrl' => self::fileUrl($partner->logo_path),
            'url' => $partner->url,
        ];
    }

    /** @return array<string, mixed> */
    public static function slide(Slide $slide): array
    {
        return [
            'id' => $slide->id,
            'title' => $slide->title,
            'subtitle' => $slide->subtitle,
            'imageUrl' => self::fileUrl($slide->image_path),
            'mobileImageUrl' => self::fileUrl($slide->mobile_image_path),
            'linkUrl' => $slide->link_url,
            // Tombol hanya ada bila ada tautannya.
            'buttonLabel' => $slide->link_url ? $slide->button_label : null,
            'showWhole' => $slide->show_whole,
            'showTitle' => $slide->show_title,
        ];
    }

    /** @return array<string, mixed> */
    public static function popup(Popup $popup): array
    {
        return [
            'id' => $popup->id,
            'layout' => $popup->layout,
            'title' => $popup->title,
            'imageUrl' => self::fileUrl($popup->image_path),
            'text' => $popup->text,
            'buttonLabel' => $popup->button_url ? $popup->button_label : null,
            'buttonUrl' => $popup->button_label ? $popup->button_url : null,
        ];
    }

    /** @return list<array<string, mixed>> */
    public static function stats(string $placement): array
    {
        return Stat::query()->where('placement', $placement)->orderBy('sort_order')->orderBy('id')->get()
            ->map(fn (Stat $stat): array => ['label' => $stat->label, 'value' => $stat->value, 'suffix' => $stat->suffix])
            ->all();
    }

    private static function chairmanFromPeriod(): ?string
    {
        return ManagementPeriod::query()->active()->first()
            ?->members()->where('position', 'Ketua')->value('name');
    }
}
