import dbConnect from "@/lib/db";
import Customer from "@/models/Customer";

export default async function CustomerDetail({ params }) {
  await dbConnect();
  const customer = await Customer.findById(params.id).lean();

  if (!customer) {
    return <div className="p-6">Customer not found.</div>;
  }

  return (
    <div className="p-6 space-y-3">
      <h1 className="text-2xl font-bold">Customer Detail</h1>
      <p><strong>Name:</strong> {customer.name}</p>
      <p><strong>Date of Birth:</strong> {new Date(customer.dateOfBirth).toISOString().slice(0,10)}</p>
      <p><strong>Member Number:</strong> {customer.memberNumber}</p>
      <p><strong>Interests:</strong> {customer.interests}</p>
      <p><strong>Created At:</strong> {new Date(customer.createdAt).toLocaleString()}</p>
    </div>
  );
}

