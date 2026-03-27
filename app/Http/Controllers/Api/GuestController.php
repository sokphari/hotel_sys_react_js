<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Guest;
use Illuminate\Http\Request;

class GuestController extends Controller
{
    public function index()
    {
        return response()->json(Guest::all(), 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'full_name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
        ]);

        $guest = Guest::create($request->all());

        return response()->json([
            'message' => 'Guest created successfully',
            'data' => $guest
        ], 201);
    }

    public function show(string $id)
    {
        $guest = Guest::find($id);

        if (!$guest) {
            return response()->json([
                'message' => 'Guest not found'
            ], 404);
        }

        return response()->json($guest, 200);
    }

    public function update(Request $request, string $id)
    {
        $guest = Guest::find($id);

        if (!$guest) {
            return response()->json([
                'message' => 'Guest not found'
            ], 404);
        }

        $request->validate([
            'full_name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
        ]);

        $guest->update($request->all());

        return response()->json([
            'message' => 'Guest updated successfully',
            'data' => $guest
        ], 200);
    }

    public function destroy(string $id)
    {
        $guest = Guest::find($id);

        if (!$guest) {
            return response()->json([
                'message' => 'Guest not found'
            ], 404);
        }

        $guest->delete();

        return response()->json([
            'message' => 'Guest deleted successfully'
        ], 200);
    }
}