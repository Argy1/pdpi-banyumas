<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Closure;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

/** Dasar daftar yang bisa dicari, disaring, dan dibagi per halaman. */
abstract class ListController extends Controller
{
    /** Nilai parameter berupa teks; selain itu (misalnya larik) diabaikan. */
    protected function text(Request $request, string $key): string
    {
        $value = $request->query($key);

        return is_string($value) ? trim(mb_substr($value, 0, 100)) : '';
    }

    /**
     * @param  list<string>  $columns
     */
    protected function search(Builder $query, string $term, array $columns): void
    {
        if ($term === '') {
            return;
        }

        // Tanda % dan _ yang diketik pengunjung dicari apa adanya.
        $pattern = '%'.str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $term).'%';

        $query->where(function (Builder $query) use ($columns, $pattern): void {
            foreach ($columns as $column) {
                $query->orWhereRaw($query->getQuery()->getGrammar()->wrap($column)." like ? escape '!'", [$pattern]);
            }
        });
    }

    /**
     * @param  Closure(mixed): array<string, mixed>  $present
     * @return array{data: mixed, meta: array{total: int, page: int, lastPage: int}}
     */
    protected function page(Builder $query, Request $request, int $perPage, Closure $present): array
    {
        $total = (clone $query)->count();
        $lastPage = max(1, (int) ceil($total / $perPage));
        $page = min(max(1, (int) $this->text($request, 'page')), $lastPage);

        return [
            'data' => $query->forPage($page, $perPage)->get()->map($present),
            'meta' => ['total' => $total, 'page' => $page, 'lastPage' => $lastPage],
        ];
    }
}
