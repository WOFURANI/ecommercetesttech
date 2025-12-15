import { NextRequest, NextResponse } from "next/server";

interface CheckoutItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
}

interface ShippingAddress {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface Customer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface CheckoutRequestBody {
  customer: Customer;
  shippingAddress: ShippingAddress;
  items: CheckoutItem[];
  total: number;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  return /^\+?[\d\s\-()]+$/.test(phone);
}

function validateZipCode(zipCode: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zipCode);
}

function validateCheckoutData(data: CheckoutRequestBody): string | null {
  if (!data.customer || !data.shippingAddress || !data.items || !data.total) {
    return "Missing required fields";
  }

  if (!data.customer.firstName || data.customer.firstName.trim() === "") {
    return "First name is required";
  }

  if (!data.customer.lastName || data.customer.lastName.trim() === "") {
    return "Last name is required";
  }

  if (!data.customer.email || !validateEmail(data.customer.email)) {
    return "Valid email is required";
  }

  if (!data.customer.phone || !validatePhone(data.customer.phone)) {
    return "Valid phone number is required";
  }

  if (!data.shippingAddress.address || data.shippingAddress.address.trim() === "") {
    return "Street address is required";
  }

  if (!data.shippingAddress.city || data.shippingAddress.city.trim() === "") {
    return "City is required";
  }

  if (!data.shippingAddress.state || data.shippingAddress.state.trim() === "") {
    return "State is required";
  }

  if (!data.shippingAddress.zipCode || !validateZipCode(data.shippingAddress.zipCode)) {
    return "Valid ZIP code is required";
  }

  if (!Array.isArray(data.items) || data.items.length === 0) {
    return "Cart cannot be empty";
  }

  for (const item of data.items) {
    if (!item.id || !item.title || !item.price || !item.quantity) {
      return "Invalid item in cart";
    }

    if (item.quantity < 1) {
      return "Item quantity must be at least 1";
    }

    if (item.price < 0) {
      return "Item price cannot be negative";
    }
  }

  const calculatedTotal = data.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (Math.abs(calculatedTotal - data.total) > 0.01) {
    return "Total amount mismatch";
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequestBody = await request.json();

    const validationError = validateCheckoutData(body);
    if (validationError) {
      return NextResponse.json(
        { success: false, message: validationError },
        { status: 400 }
      );
    }

    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    const order = {
      orderId,
      customer: body.customer,
      shippingAddress: body.shippingAddress,
      items: body.items,
      total: body.total,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    console.log("Order created:", order);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json(
      {
        success: true,
        message: "Order placed successfully",
        orderId: order.orderId,
        order,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Checkout error:", error);
    
    return NextResponse.json(
      {
        success: false,
        message: "Failed to process order. Please try again.",
      },
      { status: 500 }
    );
  }
}
