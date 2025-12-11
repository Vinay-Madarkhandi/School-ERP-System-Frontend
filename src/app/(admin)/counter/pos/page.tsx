'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ROLES } from '@/lib/auth/permissions';
import { useItems, useBillingMutations } from '@/hooks/use-billing';
import { useAuthStore } from '@/lib/auth/auth-store';
import { Button } from '@/components/ui/button';
import { BillingItem, BillItemRequest, BillRequest, PaymentRequest } from '@/types/billing';

interface CartItem extends BillingItem {
  cartQuantity: number;
}

export default function CounterPOSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [sessionId, setSessionId] = useState<string>('');
  const [showPayment, setShowPayment] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentRequest>({
    paymentMethod: 'CASH',
    paidAmount: 0,
  });

  const { user } = useAuthStore();
  const schoolId = user?.schoolId || '';

  const { data: items, isLoading } = useItems(schoolId);
  const { createBill, processPayment, isCreatingBill, isProcessingPayment } = useBillingMutations();

  const filteredItems = items?.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.itemCode.toLowerCase().includes(search.toLowerCase())
  ) || [];

  const addToCart = (item: BillingItem) => {
    const existingItem = cart.find(i => i.id === item.id);
    if (existingItem) {
      setCart(cart.map(i =>
        i.id === item.id ? { ...i, cartQuantity: i.cartQuantity + 1 } : i
      ));
    } else {
      setCart([...cart, { ...item, cartQuantity: 1 }]);
    }
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(cart.filter(i => i.id !== itemId));
    } else {
      setCart(cart.map(i =>
        i.id === itemId ? { ...i, cartQuantity: quantity } : i
      ));
    }
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);
  };

  const calculateTax = () => {
    return cart.reduce((sum, item) => {
      const itemSubtotal = item.price * item.cartQuantity;
      return sum + (itemSubtotal * (item.taxPercentage / 100));
    }, 0);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleCreateBill = () => {
    if (!sessionId) {
      alert('Please open a session first');
      return;
    }

    const billItems: BillItemRequest[] = cart.map(item => ({
      itemId: item.id,
      quantity: item.cartQuantity,
    }));

    const billRequest: BillRequest = {
      schoolId,
      sessionId,
      items: billItems,
    };

    createBill(billRequest);
    setShowPayment(true);
  };

  const handleProcessPayment = () => {
    if (!sessionId) return;

    processPayment({ id: sessionId, data: paymentData });
    setCart([]);
    setShowPayment(false);
    setPaymentData({ paymentMethod: 'CASH', paidAmount: 0 });
  };

  return (
    <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.STAFF]}>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Counter POS</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Items Section */}
              <div className="lg:col-span-2 bg-white shadow rounded-lg p-6">
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Search items..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {isLoading ? (
                  <p className="text-gray-500">Loading items...</p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto">
                    {filteredItems.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => addToCart(item)}
                        className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-blue-50 hover:border-blue-500 transition"
                      >
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.itemCode}</p>
                        <p className="text-lg font-bold text-blue-600 mt-2">₹{item.price.toFixed(2)}</p>
                        <p className="text-xs text-gray-500">Stock: {item.stockQuantity}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Section */}
              <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Cart</h2>

                <div className="space-y-3 mb-4 max-h-[400px] overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center border-b pb-2">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-500">₹{item.price.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          -
                        </button>
                        <span className="font-medium">{item.cartQuantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">₹{calculateSubtotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax:</span>
                    <span className="font-medium">₹{calculateTax().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-blue-600">₹{calculateTotal().toFixed(2)}</span>
                  </div>
                </div>

                {!showPayment ? (
                  <Button
                    onClick={handleCreateBill}
                    disabled={cart.length === 0 || isCreatingBill}
                    className="w-full mt-4"
                  >
                    {isCreatingBill ? 'Creating Bill...' : 'Create Bill'}
                  </Button>
                ) : (
                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Method
                      </label>
                      <select
                        value={paymentData.paymentMethod}
                        onChange={(e) => setPaymentData({ ...paymentData, paymentMethod: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      >
                        <option value="CASH">Cash</option>
                        <option value="CREDIT_CARD">Credit Card</option>
                        <option value="DEBIT_CARD">Debit Card</option>
                        <option value="UPI">UPI</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Amount Paid
                      </label>
                      <input
                        type="number"
                        value={paymentData.paidAmount}
                        onChange={(e) => setPaymentData({ ...paymentData, paidAmount: parseFloat(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                        min="0"
                        step="0.01"
                      />
                    </div>

                    <Button
                      onClick={handleProcessPayment}
                      disabled={isProcessingPayment}
                      className="w-full"
                    >
                      {isProcessingPayment ? 'Processing...' : 'Complete Payment'}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
