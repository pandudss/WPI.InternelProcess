import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "./ui/card";
import { Button } from "./ui/button";

function calculateFees(
  billingCode: string,
  totalVolume: number,
) {
  // Extract the part inside brackets (e.g., "V-Code")
  const match = billingCode.match(/\(([^)]+)\)/);
  const code = match ? match[1] : ""; // "V-Code", "F-Code", "P-Code"

  if (code.startsWith("F")) {
    return {
      wpiFee: totalVolume * 0.031,
      wpiLabel: "3.1% of total volume",
    };
  } else if (code.startsWith("V")) {
    return { wpiFee: 2000, wpiLabel: "Flat fee ₹2000" };
  } else if (code.startsWith("P")) {
    if (totalVolume <= 50000) {
      return {
        wpiFee: totalVolume * 0.04,
        wpiLabel: "4% of total volume",
      };
    } else {
      return {
        wpiFee: totalVolume * 0.035,
        wpiLabel: "3.5% of total volume",
      };
    }
  }
  return { wpiFee: 0, wpiLabel: "Unknown" };
}

export default function GenerateInvoicePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const claim = location.state?.claim;
  const [invoiceGenerated, setInvoiceGenerated] =
    useState(false);
  const [invoiceNumber, setInvoiceNumber] =
    useState("INV-0000000001"); // 👈 Dummy invoice number

  if (!claim) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <Card>
          <CardHeader>
            <CardTitle>Invoice Error</CardTitle>
          </CardHeader>
          <CardContent>
            No claim data found. Please return to the claim
            details page.
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const paidJobs = claim.jobs.filter(
    (job: any) => job.status === "paid",
  );
  const totalVolume = paidJobs.reduce(
    (sum: number, job: any) =>
      sum + parseFloat(job.laborHours || "0"),
    0,
  );

  const { wpiFee } = calculateFees(
    claim.billingCode,
    totalVolume,
  );
  const connectionCharges = 500;
  const onlineProcessingFees = 250;
  const customFees = 100;
  const totalInvoiceAmount =
    wpiFee +
    connectionCharges +
    onlineProcessingFees +
    customFees;
  const dueDate = new Date(
    new Date().setMonth(new Date().getMonth() + 1),
  ).toLocaleDateString();

  function handleGenerateInvoice() {
    const invNum = "INV-" + Math.floor(Math.random() * 1e12);
    setInvoiceNumber(invNum);
    setInvoiceGenerated(true);
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <Card className="shadow-lg border rounded-lg">
        <CardHeader className="text-center border-b pb-6">
          <h1 className="text-2xl font-bold">Invoice</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Invoice Number:{" "}
            <span className="font-mono">{invoiceNumber}</span>
          </p>
        </CardHeader>

        <CardContent className="p-6">
          {/* Dealer & Claim Info */}
          <div className="grid grid-cols-1 gap-6 mb-8 text-sm">
            <div>
              <p className="font-semibold">Claim Info:</p>
              <p>Claim ID: {claim.id}</p>
              <p>RO Number: {claim.roNumber}</p>
              <p>Billing Code: {claim.billingCode}</p>
            </div>
            <div>
              <p className="font-semibold">Billed To:</p>
              <p>{claim.dealer}</p>
            </div>
          </div>

          {/* Line Items */}
          <h2 className="font-semibold mb-2">Paid Jobs</h2>
          {paidJobs.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No paid jobs for this claim.
            </p>
          ) : (
            <table className="w-full border text-sm mb-6">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Job ID</th>
                  <th className="p-2 border">
                    Labor Operation Code
                  </th>
                  <th className="p-2 border">Labor Hours</th>
                  <th className="p-2 border">Part Number</th>
                  <th className="p-2 border">Part Cost</th>
                </tr>
              </thead>
              <tbody className="text-center">
                {paidJobs.map((job: any) => (
                  <tr key={job.id}>
                    <td className="p-2 border">{job.id}</td>
                    <td className="p-2 border">
                      {job.laborOperationCode}
                    </td>
                    <td className="p-2 border">
                      {job.laborHours}
                    </td>
                    <td className="p-2 border">
                      {job.partNumberReplaced}
                    </td>
                    <td className="p-2 border">
                      ₹{job.partCost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Invoice Summary */}
          <div className="mt-6 p-4 border rounded bg-gray-50">
            <h2 className="text-lg font-semibold mb-2">
              Summary
            </h2>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>Total Processed Volume</div>
              <div className="text-right">{claim.amount}</div>
              <div>WPI Fee -{claim.billingCode}</div>
              <div className="text-right">₹382.70</div>
              <div>Connection Charges</div>
              <div className="text-right">₹500</div>
              <div>Online Processing Fees</div>
              <div className="text-right">₹250</div>
              <div>Custom Fees</div>
              <div className="text-right">₹100</div>
              <div className="font-bold">
                Total Invoice Amount
              </div>
              <div className="font-bold text-right">
                ₹1232.70
              </div>
              <div>Payment Due Date</div>
              <div className="text-right">07/31/2024</div>
            </div>
          </div>

          {/* Invoice Action */}
          {!invoiceGenerated ? (
            <Button
              className="mt-6 w-full"
              onClick={handleGenerateInvoice}
            >
              Generate Invoice
            </Button>
          ) : (
            <div className="mt-6 p-3 bg-green-100 rounded text-center text-sm">
              ✅ Invoice{" "}
              <span className="font-mono">{invoiceNumber}</span>{" "}
              has been generated for{" "}
              <span className="font-semibold">
                {claim.dealer}
              </span>
              .
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-end p-4 border-t">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
          >
            Back to Claim
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}