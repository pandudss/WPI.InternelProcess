import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Eye, Calendar, Search } from "lucide-react";
import BillingClaimDetailsPage from "./BillingClaimDetailsPage";

const dealers = [
  "ABC Motors",
  "XYZ Auto",
  "LMN Cars",
  "PQR Motors",
  "RST Auto",
];

const statuses = [
  { value: "all", label: "All Status" },
  { value: "under-review", label: "Under Review" },
  { value: "paid", label: "Paid" },
  { value: "completed", label: "Completed" },
];

const staticClaims = [
  {
    id: "CLM-2024-001",
    dealer: "ABC Motors",
    uploadDateTime: "2024-09-11 14:30",
    status: "paid",
    roNumber: "RO-2024-4567",
    amount: "$2,340.00",
    dealerType: "Individual Dealers",
    billingCode: "Volume Charts (V-Code)",
    groupId: "G-001",
    jobs: [
      {
        id: "job-0",
        laborOperationCode: "LOP111",
        laborHours: "1.5",
        partNumberReplaced: "PN123",
        partCost: "2300.00",
        failureCode: "FC111",
        repairNarrative: "Replaced faulty starter motor.",
        recallCode: "",
        vin: "4T1BF1FK5GU123456",
        repairDate: "2025-09-11",
        internalNotes: "",
        poNumber: "PO1000",
        jobType: "Warranty",
        createdAt: "2025-09-11T08:30:00Z",
        createdBy: "technician0",
        status: "paid",
      },
    ],
  },
  {
    id: "CLM-2024-002",
    dealer: "XYZ Auto",
    uploadDateTime: "2024-09-11 13:15",
    status: "under-review",
    roNumber: "RO-2024-4568",
    amount: "$1,850.00",
    dealerType: "Multi-Store Groups",
    billingCode: "Tiered Percentages (P-Code)",
    groupId: "G-002",
    jobs: [
      {
        id: "job-1",
        laborOperationCode: "LOP123",
        laborHours: "2.5",
        partNumberReplaced: "PN456",
        partCost: "5000.00",
        failureCode: "FC789",
        repairNarrative: "Replaced faulty alternator.",
        recallCode: "RC001",
        vin: "1HGCM82633A123456",
        repairDate: "2025-09-10",
        internalNotes: "",
        poNumber: "PO1001",
        jobType: "Warranty",
        createdAt: "2025-09-10T09:00:00Z",
        createdBy: "technician1",
        status: "under-review",
      },
      {
        id: "job-2",
        laborOperationCode: "LOP789",
        laborHours: "1.2",
        partNumberReplaced: "PN321",
        partCost: "6000.00",
        failureCode: "FC654",
        repairNarrative: "Replaced worn brake pads.",
        recallCode: "",
        vin: "2T1BURHE0JC123789",
        repairDate: "2025-09-12",
        internalNotes: "",
        poNumber: "PO1002",
        jobType: "Customer Pay",
        createdAt: "2025-09-12T14:30:00Z",
        createdBy: "technician2",
        status: "paid",
      },
    ],
  },
  {
    id: "CLM-2024-003",
    dealer: "LMN Cars",
    uploadDateTime: "2024-09-10 11:10",
    status: "completed",
    roNumber: "RO-2024-4569",
    amount: "$3,200.00",
    dealerType: "Multi-Brand Groups",
    billingCode: "Flat Percentages (F-Code)",
    groupId: "G-003",
    jobs: [
      {
        id: "job-3",
        laborOperationCode: "LOP456",
        laborHours: "3.0",
        partNumberReplaced: "PN789",
        partCost: "7500.00",
        failureCode: "FC321",
        repairNarrative: "Replaced transmission assembly.",
        recallCode: "RC002",
        vin: "3N1AB7AP6GY123456",
        repairDate: "2025-09-08",
        internalNotes: "",
        poNumber: "PO1003",
        jobType: "Warranty",
        createdAt: "2025-09-08T10:15:00Z",
        createdBy: "technician3",
        status: "paid",
      },
      {
        id: "job-4",
        laborOperationCode: "LOP654",
        laborHours: "2.2",
        partNumberReplaced: "PN987",
        partCost: "3200.00",
        failureCode: "FC852",
        repairNarrative: "Replaced faulty fuel pump.",
        recallCode: "",
        vin: "5YJ3E1EA7JF123456",
        repairDate: "2025-09-09",
        internalNotes: "Customer requested expedited repair.",
        poNumber: "PO1004",
        jobType: "Customer Pay",
        createdAt: "2025-09-09T15:45:00Z",
        createdBy: "technician4",
        status: "paid",
      },
    ],
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "under-review":
      return (
        <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs">
          Under Review
        </span>
      );
    case "paid":
      return (
        <span className="bg-blue-500 text-white px-2 py-1 rounded text-xs">
          Paid
        </span>
      );
    case "completed":
      return (
        <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">
          Completed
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

export default function BillingClaimsPage() {
  const [dealerFilter, setDealerFilter] = useState("all");
  const [claimIdSearch, setClaimIdSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedClaim, setSelectedClaim] = useState<
    null | (typeof staticClaims)[0]
  >(null);

  // Read status from query param
  const params = new URLSearchParams(window.location.search);
  const statusFromQuery = params.get("status");
  // Use status from query if present
  const effectiveStatusFilter = statusFromQuery || statusFilter;

  const filteredClaims = staticClaims.filter((claim) => {
    if (dealerFilter !== "all" && claim.dealer !== dealerFilter)
      return false;
    if (
      claimIdSearch &&
      !(
        claim.id
          .toLowerCase()
          .includes(claimIdSearch.toLowerCase()) ||
        claim.roNumber
          .toLowerCase()
          .includes(claimIdSearch.toLowerCase())
      )
    )
      return false;
    if (
      effectiveStatusFilter !== "all" &&
      claim.status !== effectiveStatusFilter
    )
      return false;
    if (
      fromDate &&
      new Date(claim.uploadDateTime) < new Date(fromDate)
    )
      return false;
    if (
      toDate &&
      new Date(claim.uploadDateTime) > new Date(toDate)
    )
      return false;
    return true;
  });

  if (selectedClaim) {
    return (
      <BillingClaimDetailsPage
        claim={selectedClaim}
        onBack={() => setSelectedClaim(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Claims</h1>
      </div>
      <Card className="mb-6">
        <CardContent className="flex flex-row gap-4 bg-white p-4 rounded-lg flex-wrap items-center">
          {/* Claim ID Search */}
          <div className="relative flex-1 min-w-[200px]">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Search className="h-4 w-4 text-muted-foreground" />
            </span>
            <Input
              placeholder="Search Claim ID, RO Number"
              value={claimIdSearch}
              onChange={(e) => setClaimIdSearch(e.target.value)}
              className="pl-10"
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
          {/* Date Filters Title */}
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-blue-600" />
            <h3 className="text-sm font-semibold text-gray-800">
              Filter by Upload Date
            </h3>
          </div>
          {/* Date Filters Title */}
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600">
              From:
            </label>
            <Input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border border-input bg-background px-3 py-1.5 rounded-md text-sm"
            />
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600">To:</label>
            <Input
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
                <TableHead>Dealer</TableHead>

                <TableHead>RO Number</TableHead>
                <TableHead>Upload Date/Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClaims.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={10}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No claims found
                  </TableCell>
                </TableRow>
              ) : (
                filteredClaims.map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell>{claim.id}</TableCell>
                    <TableCell>{claim.dealer}</TableCell>

                    <TableCell>{claim.roNumber}</TableCell>
                    <TableCell>
                      {claim.uploadDateTime}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(claim.status)}
                    </TableCell>
                    <TableCell>{claim.amount}</TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedClaim(claim)}
                      >
                        <Eye className="h-4 w-4 mr-1" /> View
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