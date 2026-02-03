<?php

namespace App\Services\Item;

use App\Models\Item;
use Illuminate\Support\Collection;

interface ItemServiceInterface {
    public function getAll(): Collection;
    public function create(array $data): Item;
    public function getById(int $id): Item;
    public function update(int $id, array $data): Item;
    public function delete(int $id): void;
}