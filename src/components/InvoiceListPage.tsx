import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Eye, Download } from "lucide-react";

const dealers = ["ABC Motors", "XYZ Auto", "LMN Cars"];
const statuses = [
  { value: "all", label: "All Status" },
  { value: "Paid", label: "Paid" },
  { value: "Due", label: "Due" },
];

const staticInvoices = [
  {
    id: "INV-2024-001",
    claimId: "CLM-2024-001",
    date: "2024-06-01",
    dealer: "ABC Motors",
    amount: 1232.7,
    status: "Paid",
  },
  {
    id: "INV-2024-002",
    claimId: "CLM-2024-002",
    date: "2024-06-15",
    dealer: "XYZ Auto",
    amount: 1850.0,
    status: "Due",
  },
  {
    id: "INV-2024-003",
    claimId: "CLM-2024-003",
    date: "2024-07-01",
    dealer: "LMN Cars",
    amount: 3200.0,
    status: "Paid",
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "Paid":
      return (
        <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">
          Paid
        </span>
      );
    case "Due":
      return (
        <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs">
          Due
        </span>
      );
    default:
      return (
        <span className="bg-gray-300 text-gray-800 px-2 py-1 rounded text-xs">
          {status}
        </span>
      );
  }
}

const invoiceDetails = [
  {
    description: "Labor - Engine Diagnosis",
    qty: 3,
    rate: 125,
    amount: 375,
  },
  {
    description: "Labor - Engine Repair",
    qty: 8,
    rate: 125,
    amount: 1000,
  },
  {
    description: "Parts - Engine Components",
    qty: 1,
    rate: 875,
    amount: 875,
  },
  {
    description: "Miscellaneous Supplies",
    qty: 1,
    rate: 200,
    amount: 200,
  },
];

const paymentStatus = {
  method: "ACH Transfer",
  reference: "ACH-2025-0156",
  date: "2024-06-02",
  bank: "First National Bank ****1234",
};

export default function InvoiceListPage() {
  const [dealerFilter, setDealerFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const filteredInvoices = staticInvoices.filter((invoice) => {
    if (
      dealerFilter !== "all" &&
      invoice.dealer !== dealerFilter
    )
      return false;
    if (
      searchTerm &&
      !(
        invoice.id
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase()) ||
        invoice.claimId
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase())
      )
    )
      return false;
    if (
      statusFilter !== "all" &&
      invoice.status !== statusFilter
    )
      return false;
    if (fromDate && new Date(invoice.date) < new Date(fromDate))
      return false;
    if (toDate && new Date(invoice.date) > new Date(toDate))
      return false;
    return true;
  });

  function handleDownload(invoiceId: string) {
    // Placeholder for download logic
    alert(`Download invoice ${invoiceId}`);
  }

  if (selectedInvoice) {
    // Invoice Details View
    return (
      <div className="max-w-6xl mx-auto py-8">
        <Button
          variant="outline"
          className="mb-4"
          onClick={() => setSelectedInvoice(null)}
        >
          ← Back to Invoices
        </Button>
        <div className=" rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-2">
            Invoice {selectedInvoice.id}
          </h2>
          <div className="text-lg text-muted-foreground mb-4">
            Engine repair reimbursement
          </div>
          <div className="grid grid-cols-12 gap-6">
            {/* LEFT SIDE (8/12 width) */}
            <div className="col-span-8 space-y-6">
              {/* Invoice Summary */}
              <Card>
                <CardContent>
                  <h3 className="font-semibold mb-4 mt-2">
                    Invoice Summary
                  </h3>
                  <div className="grid grid-cols-4 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-muted-foreground">
                        Invoice Date
                      </div>
                      <div className="font-bold">
                        {selectedInvoice.date}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">
                        Due Date
                      </div>
                      <div className="font-bold">
                        {selectedInvoice.dueDate ||
                          "2025-03-01"}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">
                        Type
                      </div>
                      <div className="font-bold text-blue-700">
                        Warranty Claim
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">
                        Related Claim
                      </div>
                      <div className="font-bold text-blue-700">
                        {selectedInvoice.claimId}
                      </div>
                    </div>
                  </div>
                  {/* Status badge */}
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    {selectedInvoice.status}
                  </span>
                </CardContent>
              </Card>

              {/* Invoice Details */}
              <Card className="col-span-2">
                <CardContent>
                  <h3 className="font-semibold mb-2 mt-2">
                    Invoice Details
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b bg-gray-50 text-left text-sm">
                          <th className="py-2 px-3">
                            Description
                          </th>
                          <th className="py-2 px-3 text-right">
                            Qty/Hours
                          </th>
                          <th className="py-2 px-3 text-right">
                            Rate
                          </th>
                          <th className="py-2 px-3 text-right">
                            Amount
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoiceDetails.map((item, idx) => (
                          <tr
                            key={idx}
                            className="border-b text-sm"
                          >
                            <td className="py-2 px-3">
                              {item.description}
                            </td>
                            <td className="py-2 px-3 text-right">
                              {item.qty}
                            </td>
                            <td className="py-2 px-3 text-right">
                              {item.rate
                                ? `₹${item.rate}`
                                : "-"}
                            </td>
                            <td className="py-2 px-3 text-right">
                              {item.amount
                                ? `₹${item.amount}`
                                : "-"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Totals Section */}
                  <div className="mt-4 text-right text-sm space-y-1">
                    <div>
                      <span className="mr-2 font-medium">
                        Subtotal:
                      </span>
                      <span>
                        ₹{selectedInvoice.amount.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <span className="mr-2 font-medium">
                        Tax:
                      </span>
                      <span>₹0</span>
                    </div>
                    <div className="pt-2 text-lg font-bold">
                      Total: ₹
                      {selectedInvoice.amount.toFixed(2)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-span-4 flex flex-col gap-6">
              {/* Payment Status */}
              {selectedInvoice.status !== "Due" && (
                <Card>
                  <CardContent>
                    <h3 className="font-semibold mb-4 mt-2">
                      Payment Status
                    </h3>
                    <div className="text-sm mb-2">
                      Payment Method{" "}
                      <span className="font-bold text-blue-700">
                        {paymentStatus.method}
                      </span>
                    </div>
                    <div className="text-sm mb-2">
                      Reference{" "}
                      <span className="font-bold text-blue-700">
                        {paymentStatus.reference}
                      </span>
                    </div>
                    <div className="text-sm mb-2">
                      Payment Date{" "}
                      <span className="font-bold">
                        {paymentStatus.date}
                      </span>
                    </div>
                    <div className="text-sm mb-2">
                      Bank Account{" "}
                      <span className="font-bold text-blue-700">
                        {paymentStatus.bank}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Actions */}
              <Card>
                <CardContent>
                  <h3 className="font-semibold mb-4 mt-2">
                    Actions
                  </h3>
                  <Button
                    className="w-full mb-2"
                    onClick={() =>
                      handleDownload(selectedInvoice.id)
                    }
                  >
                    <Download className="h-4 w-4 mr-1" />{" "}
                    Download Invoice
                  </Button>
                  <Button className="w-full" variant="outline">
                    Print Invoice
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Invoice List View
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Invoices</h1>
      <Card className="mb-6">
        <CardContent className="flex flex-row gap-4 bg-white p-4 rounded-lg flex-wrap items-center">
          {/* Claim ID / Invoice ID Search */}
          <div className="relative flex-1 min-w-[200px]">
            <input
              placeholder="Search Claim ID or Invoice ID"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-3 border border-input bg-background px-3 py-2 rounded-md text-sm w-full"
            />
          </div>
          {/* Dealer Filter */}
          <div className="flex items-center space-x-2 min-w-[180px]">
            <select
              value={dealerFilter}
              onChange={(e) => setDealerFilter(e.target.value)}
              className="border border-input bg-background px-3 py-2 rounded-md text-sm min-w-[150px]"
            >
              <option value="all">All Dealers</option>
              {dealers.map((dealer) => (
                <option key={dealer} value={dealer}>
                  {dealer}
                </option>
              ))}
            </select>
          </div>
          {/* Status Filter */}
          <div className="flex items-center space-x-2 min-w-[160px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-input bg-background px-3 py-2 rounded-md text-sm min-w-[150px]"
            >
              {statuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          {/* Date Filters */}
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600">
              From:
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border border-input bg-background px-3 py-1.5 rounded-md text-sm"
            />
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600">To:</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border border-input bg-background px-3 py-1.5 rounded-md text-sm"
            />
          </div>
          {/* Clear Dates Button */}
          {(fromDate || toDate) && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFromDate("");
                setToDate("");
              }}
              className="text-gray-600 hover:text-gray-800"
            >
              Clear Dates
            </Button>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Claim ID</TableHead>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Invoice Date</TableHead>
                <TableHead>Dealer</TableHead>
                <TableHead>Invoice Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No invoices found
                  </TableCell>
                </TableRow>
              ) : (
                filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>{invoice.claimId}</TableCell>
                    <TableCell>{invoice.id}</TableCell>
                    <TableCell>{invoice.date}</TableCell>
                    <TableCell>{invoice.dealer}</TableCell>
                    <TableCell>
                      ₹{invoice.amount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(invoice.status)}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setSelectedInvoice(invoice)
                        }
                      >
                        <Eye className="h-4 w-4 mr-1" /> View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="ml-2"
                        onClick={() =>
                          handleDownload(invoice.id)
                        }
                      >
                        <Download className="h-4 w-4 mr-1" />{" "}
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}