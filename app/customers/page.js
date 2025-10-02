"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    dateOfBirth: "",
    memberNumber: "",
    interests: "",
  });
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/customers", { cache: "no-store" });
    const data = await res.json();
    setCustomers(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function addCustomer(e) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      memberNumber: Number(form.memberNumber),
    };
    await fetch("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setForm({ name: "", dateOfBirth: "", memberNumber: "", interests: "" });
    setSaving(false);
    await load();
  }

  async function deleteCustomer(id) {
    if (!confirm("Delete this customer?")) return;
    await fetch("/api/customers", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await load();
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Customers</h1>

      {/* Add Form */}
      <form onSubmit={addCustomer} className="grid gap-3 max-w-xl p-4 rounded-2xl shadow">
        <h2 className="font-semibold">Add New Customer</h2>
        <input
          className="border p-2 rounded"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="border p-2 rounded"
          type="date"
          value={form.dateOfBirth}
          onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
          required
        />
        <input
          className="border p-2 rounded"
          type="number"
          placeholder="Member Number"
          value={form.memberNumber}
          onChange={(e) => setForm({ ...form, memberNumber: e.target.value })}
          required
        />
        <input
          className="border p-2 rounded"
          placeholder="Interests (e.g., movies, football)"
          value={form.interests}
          onChange={(e) => setForm({ ...form, interests: e.target.value })}
        />
        <button
          className="bg-black text-white rounded-xl px-4 py-2 disabled:opacity-50"
          disabled={saving}
          type="submit"
        >
          {saving ? "Saving..." : "Add Customer"}
        </button>
      </form>

      {/* List */}
      <div className="overflow-x-auto">
        {loading ? (
          <div>Loading...</div>
        ) : customers.length === 0 ? (
          <div>No customers yet.</div>
        ) : (
          <table className="min-w-full border rounded-2xl overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3 border">Name</th>
                <th className="text-left p-3 border">DOB</th>
                <th className="text-left p-3 border">Member #</th>
                <th className="text-left p-3 border">Interests</th>
                <th className="text-left p-3 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c._id}>
                  <td className="p-3 border">
                    <Link className="underline" href={`/customers/${c._id}`}>
                      {c.name}
                    </Link>
                  </td>
                  <td className="p-3 border">
                    {new Date(c.dateOfBirth).toISOString().slice(0, 10)}
                  </td>
                  <td className="p-3 border">{c.memberNumber}</td>
                  <td className="p-3 border">{c.interests}</td>
                  <td className="p-3 border">
                    <Link
                      className="mr-3 underline"
                      href={`/customers/edit/${c._id}`}
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteCustomer(c._id)}
                      className="text-red-600 underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

