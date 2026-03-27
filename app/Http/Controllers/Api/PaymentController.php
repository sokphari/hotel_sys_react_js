<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Booking;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function index()
    {
        // $payments = Payment::with('booking')->get();
        $payments = Payment::with('booking.guest', 'booking.room')->get();
        //load nested relationship

        return response()->json($payments, 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'amount' => 'required|numeric|min:0',
            'payment_method' => 'required|in:cash,card,aba,wing',
            'payment_date' => 'required|date',
        ]);

        $payment = Payment::create([
            'booking_id' => $request->booking_id,
            'amount' => $request->amount,
            'payment_method' => $request->payment_method,
            'payment_date' => $request->payment_date,
        ]);

        return response()->json([
            'message' => 'Payment created successfully',
            // 'data' => $payment->load('booking')
            'data' => $payment->load('booking.guest', 'booking.room')
        ], 201);
    }

    public function show(string $id)
    {
        // $payment = Payment::with('booking')->find($id);
        $payment = Payment::with('booking.guest', 'booking.room')->find($id);
        //load nested relationship


        if (!$payment) {
            return response()->json([
                'message' => 'Payment not found'
            ], 404);
        }

        return response()->json($payment, 200);
    }

    public function update(Request $request, string $id)
    {
        $payment = Payment::find($id);

        if (!$payment) {
            return response()->json([
                'message' => 'Payment not found'
            ], 404);
        }

        $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'amount' => 'required|numeric|min:0',
            'payment_method' => 'required|in:cash,card,aba,wing',
            'payment_date' => 'required|date',
        ]);

        $payment->update([
            'booking_id' => $request->booking_id,
            'amount' => $request->amount,
            'payment_method' => $request->payment_method,
            'payment_date' => $request->payment_date,
        ]);

        return response()->json([
            'message' => 'Payment updated successfully',
            'data' => $payment->load('booking.guest', 'booking.room')
        ], 200);
    }

    public function destroy(string $id)
    {
        $payment = Payment::find($id);

        if (!$payment) {
            return response()->json([
                'message' => 'Payment not found'
            ], 404);
        }

        $payment->delete();

        return response()->json([
            'message' => 'Payment deleted successfully'
        ], 200);
    }
}