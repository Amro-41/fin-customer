import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Customer from "@/models/Customer";

// CREATE a new customer
export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const customer = await Customer.create(body);
  return NextResponse.json(customer, { status: 201 });
}

// READ all customers
export async function GET() {
  await dbConnect();
  const customers = await Customer.find();
  return NextResponse.json(customers);
}

// UPDATE a customer by ID
export async function PUT(req) {
  await dbConnect();
  const { id, ...data } = await req.json();
  const customer = await Customer.findByIdAndUpdate(id, data, { new: true });
  return NextResponse.json(customer);
}

// DELETE a customer by ID
export async function DELETE(req) {
  await dbConnect();
  const { id } = await req.json();
  await Customer.findByIdAndDelete(id);
  return NextResponse.json({ message: "Customer deleted" });
}


