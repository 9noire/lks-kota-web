<?php

namespace App\Http\Controllers;

use App\Services\Item\ItemServiceInterface;
use Illuminate\Http\Request;

class ItemController extends Controller
{
    protected ItemServiceInterface $itemService;

    public function __construct(ItemServiceInterface $itemService)  
    {
        $this->itemService = $itemService;
    }

    public function index() {
        return response() -> json([
            "data" => $this->itemService->getAll()
        ]);
    }

    public function show (int $id) {
        return response() -> json(["data" => $this->itemService->getById($id)]);
    }

    public function store (Request $req) {
        $validated = $req->validate([
            'name' => 'required|string',
            'stock' => 'required|integer',
            'price' => 'required|numeric'
        ]);

        return response()->json([
            "data" => $this->itemService->create($validated)
        ], 201);
    }

    public function update (Request $req, int $id) {
        $validated = $req->validate([
            'name' => 'sometimes|string',
            'stock' => 'sometimes|integer',
            'price' => 'sometimes|numeric'
        ]);

        return response()->json([
            'data' => $this->itemService->update($id, $validated)
        ]);
    }

    public function destroy(int $id) {
        $this->itemService->delete($id);

        return response()->json([
            "message" => "barang dihapus"
        ]);
    }
}