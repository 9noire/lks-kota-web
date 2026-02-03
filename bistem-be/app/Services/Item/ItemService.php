<?php

namespace App\Services\Item;

use App\Models\Item;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Auth;

class ItemService implements ItemServiceInterface {
    public function getAll(): Collection {
        return Item::all();
    }

    public function getById(int $id): Item
    {
        return Item::findOrFail($id);
    }

    public function create(array $data): Item
    {
        if (!Auth::check() || Auth::user()->role !== "admin") {
            abort("403", "hanya admin yang dapat menambah barang");
        }

        return Item::create($data);
    }

    public function update(int $id, array $data): Item
    {
        if (!Auth::check() || Auth::user()->role !== "admin") {
            abort("403", "hanya admin yang dapat menambah barang");
        }

        $item = Item::findOrFail($id);
        $item->update($data);

        return $item;
    }

    public function delete(int $id): void
    {
        if (!Auth::check() || Auth::user()->role !== "admin") {
            abort("403", "hanya admin yang dapat menambah barang");
        }

        $item = Item::findOrFail($id);
        $item->delete();
    }
}