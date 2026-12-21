<x-filament-panels::page>
    <div class="pdpi-dash">
        <section class="pdpi-hero" aria-labelledby="pdpi-greeting">
            <div class="pdpi-hero-top">
                <div class="pdpi-hero-text">
                    <h1 id="pdpi-greeting">{{ $greeting }}, {{ $userName }}</h1>
                    <p class="pdpi-hero-headline">{{ $summary->headline() }}</p>
                    <p class="pdpi-hero-date">{{ $today }} · {{ $summary->siteName() }}</p>
                </div>
                <img class="pdpi-hero-logo" src="{{ asset('images/logo-pdpi.png') }}" alt="" width="104" height="104">
            </div>

            <nav class="pdpi-actions" aria-label="Tindakan cepat">
                @foreach ($actions as $action)
                    <a href="{{ $action['url'] }}" @class(['pdpi-action', 'is-primary' => $loop->first])>
                        <x-filament::icon :icon="$action['icon']" class="pdpi-icon" />
                        {{ $action['label'] }}
                    </a>
                @endforeach
            </nav>

            <dl class="pdpi-figures">
                @foreach ($summary->figures() as $figure)
                    <a href="{{ $figure['url'] }}" class="pdpi-figure">
                        <dd>{{ $figure['value'] }}</dd>
                        <dt>{{ $figure['label'] }}</dt>
                    </a>
                @endforeach
            </dl>
        </section>

        <div class="pdpi-grid">
            <section class="pdpi-panel pdpi-span-2" aria-labelledby="pdpi-ready">
                @php
                    $missing = $summary->missing();
                    $total = count($summary->checklist());
                    $percent = $summary->completeness();
                @endphp
                <header class="pdpi-panel-head">
                    <div>
                        <h2 id="pdpi-ready">Kesiapan web publik</h2>
                        <p>{{ $total - count($missing) }} dari {{ $total }} isian sudah lengkap</p>
                    </div>
                    <strong class="pdpi-percent">{{ $percent }}%</strong>
                </header>

                <div class="pdpi-meter" role="progressbar" aria-label="Kesiapan web publik" aria-valuenow="{{ $percent }}" aria-valuemin="0" aria-valuemax="100">
                    <span style="width: {{ $percent }}%"></span>
                </div>

                @if ($missing)
                    <ul class="pdpi-todo">
                        @foreach ($missing as $item)
                            <li>
                                <a href="{{ $item['url'] }}">
                                    <span class="pdpi-todo-dot" aria-hidden="true"></span>
                                    <span>{{ $item['label'] }}</span>
                                    <x-filament::icon icon="heroicon-m-chevron-right" class="pdpi-icon pdpi-chevron" />
                                </a>
                            </li>
                        @endforeach
                    </ul>
                @else
                    <p class="pdpi-empty">Semua isian utama sudah lengkap.</p>
                @endif
            </section>

            <section class="pdpi-panel" aria-labelledby="pdpi-messages">
                <header class="pdpi-panel-head">
                    <h2 id="pdpi-messages">Pesan terbaru</h2>
                    <a href="{{ \App\Filament\Resources\ContactMessages\ContactMessageResource::getUrl() }}" class="pdpi-more">Semua pesan</a>
                </header>

                @forelse ($summary->latestMessages() as $message)
                    @if ($loop->first)
                        <ul class="pdpi-list">
                    @endif
                    <li class="pdpi-message">
                        <div>
                            <p class="pdpi-list-title">{{ $message->name }}</p>
                            <p class="pdpi-list-sub">{{ \Illuminate\Support\Str::limit($message->message, 70) }}</p>
                            <p class="pdpi-list-meta">{{ $message->topic->getLabel() }} · {{ $message->created_at->diffForHumans() }}</p>
                        </div>
                        @if ($message->status === \App\Enums\MessageStatus::Unread)
                            <span class="pdpi-tag is-new">Baru</span>
                        @endif
                    </li>
                    @if ($loop->last)
                        </ul>
                    @endif
                @empty
                    <div class="pdpi-empty">
                        <x-filament::icon icon="heroicon-o-inbox" class="pdpi-empty-icon" />
                        <p>Belum ada pesan. Pesan dari formulir kontak web akan muncul di sini.</p>
                    </div>
                @endforelse
            </section>

            <section class="pdpi-panel pdpi-span-2" aria-labelledby="pdpi-people">
                @php
                    $divisions = $summary->membersByDivision();
                    $largest = max(1, $divisions->max() ?? 1);
                @endphp
                <header class="pdpi-panel-head">
                    <div>
                        <h2 id="pdpi-people">Pengurus per bidang</h2>
                        <p>{{ $summary->periodLabel() ? "Masa bakti {$summary->periodLabel()}, jumlah jabatan" : 'Belum ada masa bakti aktif' }}</p>
                    </div>
                    <a href="{{ \App\Filament\Resources\ManagementPeriods\ManagementPeriodResource::getUrl() }}" class="pdpi-more">Kelola pengurus</a>
                </header>

                @if ($divisions->isNotEmpty())
                    <table class="pdpi-bars">
                        <thead class="pdpi-sr">
                            <tr><th scope="col">Bidang</th><th scope="col">Jumlah jabatan</th></tr>
                        </thead>
                        <tbody>
                            @foreach ($divisions as $division => $count)
                                <tr title="{{ $division }}: {{ $count }} jabatan">
                                    <th scope="row">{{ $division }}</th>
                                    <td>
                                        <span class="pdpi-bar-track"><span class="pdpi-bar" style="width: {{ round($count / $largest * 100, 2) }}%"></span></span>
                                        <span class="pdpi-bar-value">{{ $count }}</span>
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                @else
                    <p class="pdpi-empty">Tambahkan masa bakti dan susunan pengurus, lalu tandai sebagai yang ditampilkan.</p>
                @endif
            </section>

            <section class="pdpi-panel" aria-labelledby="pdpi-events">
                <header class="pdpi-panel-head">
                    <h2 id="pdpi-events">Agenda mendatang</h2>
                    <a href="{{ \App\Filament\Resources\Events\EventResource::getUrl() }}" class="pdpi-more">Semua agenda</a>
                </header>

                @forelse ($summary->upcomingEvents() as $event)
                    @if ($loop->first)
                        <ul class="pdpi-list">
                    @endif
                    <li>
                        <a href="{{ \App\Filament\Resources\Events\EventResource::getUrl('edit', ['record' => $event]) }}" class="pdpi-event">
                            <time datetime="{{ $event->starts_at->toDateString() }}" class="pdpi-date">
                                <b>{{ $event->starts_at->format('j') }}</b>
                                <span>{{ $event->starts_at->translatedFormat('M') }}</span>
                            </time>
                            <span>
                                <span class="pdpi-list-title">{{ $event->title }}</span>
                                <span class="pdpi-list-meta">{{ $event->starts_at->format('H.i') }} WIB{{ $event->city ? ' · '.$event->city : '' }}</span>
                                @unless ($event->is_published)
                                    <span class="pdpi-tag">Belum tampil</span>
                                @endunless
                            </span>
                        </a>
                    </li>
                    @if ($loop->last)
                        </ul>
                    @endif
                @empty
                    <div class="pdpi-empty">
                        <x-filament::icon icon="heroicon-o-calendar" class="pdpi-empty-icon" />
                        <p>Belum ada agenda mendatang.</p>
                        <a href="{{ \App\Filament\Resources\Events\EventResource::getUrl('create') }}" class="pdpi-more">Tambah agenda</a>
                    </div>
                @endforelse
            </section>

            <section class="pdpi-panel pdpi-span-3" aria-labelledby="pdpi-content">
                <header class="pdpi-panel-head">
                    <h2 id="pdpi-content">Isi web</h2>
                </header>
                <ul class="pdpi-content">
                    @foreach ($summary->contentRows() as $row)
                        <li>
                            <a href="{{ $row['url'] }}" class="pdpi-content-link">
                                <span class="pdpi-content-icon"><x-filament::icon :icon="$row['icon']" class="pdpi-icon" /></span>
                                <span>
                                    <span class="pdpi-list-title">{{ $row['name'] }}</span>
                                    <span class="pdpi-list-meta">
                                        {{ $row['shown'] }} tampil{{ $row['hidden'] ? " · {$row['hidden']} {$row['hiddenLabel']}" : '' }}
                                    </span>
                                </span>
                            </a>
                            <a href="{{ $row['addUrl'] }}" class="pdpi-add" aria-label="Tambah {{ $row['name'] }}" title="Tambah {{ $row['name'] }}">
                                <x-filament::icon icon="heroicon-m-plus" class="pdpi-icon" />
                            </a>
                        </li>
                    @endforeach
                </ul>
            </section>
        </div>
    </div>
</x-filament-panels::page>
