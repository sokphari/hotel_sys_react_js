<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Room;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function index()
    {
        $bookings = Booking::with(['guest', 'room'])->get();

        return response()->json($bookings, 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'guest_id' => 'required|exists:guests,id',
            'room_id' => 'required|exists:rooms,id',
            'check_in' => 'required|date',
            'check_out' => 'required|date|after:check_in',
            'total_price' => 'required|numeric|min:0',
            'status' => 'nullable|in:booked,checked_in,checked_out,cancelled',
        ]);

        $room = Room::find($request->room_id);

        if ($room->status !== 'available') {
            return response()->json([
                'message' => 'This room is not available'
            ], 400);
        }

        $booking = Booking::create([
            'guest_id' => $request->guest_id,
            'room_id' => $request->room_id,
            'check_in' => $request->check_in,
            'check_out' => $request->check_out,
            'total_price' => $request->total_price,
            'status' => $request->status ?? 'booked',
        ]);

        $room->update([
            'status' => 'occupied'
        ]);

        return response()->json([
            'message' => 'Booking created successfully',
            'data' => $booking->load(['guest', 'room'])
        ], 201);
    }

    public function show(string $id)
    {
        $booking = Booking::with(['guest', 'room', 'payments'])->find($id);

        if (!$booking) {
            return response()->json([
                'message' => 'Booking not found'
            ], 404);
        }

        return response()->json($booking, 200);
    }

    public function update(Request $request, string $id)
    {
        $booking = Booking::find($id);

        if (!$booking) {
            return response()->json([
                'message' => 'Booking not found'
            ], 404);
        }

        $request->validate([
            'guest_id' => 'required|exists:guests,id',
            'room_id' => 'required|exists:rooms,id',
            'check_in' => 'required|date',
            'check_out' => 'required|date|after:check_in',
            'total_price' => 'required|numeric|min:0',
            'status' => 'required|in:booked,checked_in,checked_out,cancelled',
        ]);

        if ($booking->room_id != $request->room_id) {
            $newRoom = Room::find($request->room_id);

            if ($newRoom->status !== 'available') {
                return response()->json([
                    'message' => 'New selected room is not available'
                ], 400);
            }

            $oldRoom = Room::find($booking->room_id);
            $oldRoom->update(['status' => 'available']);
            $newRoom->update(['status' => 'occupied']);
        }

        $booking->update([
            'guest_id' => $request->guest_id,
            'room_id' => $request->room_id,
            'check_in' => $request->check_in,
            'check_out' => $request->check_out,
            'total_price' => $request->total_price,
            'status' => $request->status,
        ]);

        if (in_array($request->status, ['checked_out', 'cancelled'])) {
            $room = Room::find($booking->room_id);
            if ($room) {
                $room->update(['status' => 'available']);
            }
        }

        return response()->json([
            'message' => 'Booking updated successfully',
            'data' => $booking->load(['guest', 'room'])
        ], 200);
    }

    public function destroy(string $id)
    {
        $booking = Booking::find($id);

        if (!$booking) {
            return response()->json([
                'message' => 'Booking not found'
            ], 404);
        }

        $room = Room::find($booking->room_id);
        if ($room) {
            $room->update(['status' => 'available']);
        }

        $booking->delete();

        return response()->json([
            'message' => 'Booking deleted successfully'
        ], 200);
    }
}