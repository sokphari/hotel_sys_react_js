<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Guest;
use App\Models\Room;
use App\Models\Booking;
use App\Models\Payment;

class DashboardController extends Controller
{
    public function stats()
    {
        $totalGuests = Guest::count();
        $totalRooms = Room::count();
        $totalBookings = Booking::count();
        $totalPayments = Payment::count();

        $availableRooms = Room::where('status', 'available')->count();
        $occupiedRooms = Room::where('status', 'occupied')->count();

        $totalRevenue = Payment::sum('amount');

        return response()->json([
            'total_guests' => $totalGuests,
            'total_rooms' => $totalRooms,
            'total_bookings' => $totalBookings,
            'total_payments' => $totalPayments,
            'available_rooms' => $availableRooms,
            'occupied_rooms' => $occupiedRooms,
            'total_revenue' => $totalRevenue,
        ], 200);
    }
    public function financialReport()
{
    $totalSales = \App\Models\Payment::sum('amount');
    $totalExpenses = \App\Models\Expense::sum('amount');

    $netProfit = $totalSales - $totalExpenses;

    return response()->json([
        'total_sales' => $totalSales,
        'total_expenses' => $totalExpenses,
        'net_profit' => $netProfit,
    ], 200);
}
}