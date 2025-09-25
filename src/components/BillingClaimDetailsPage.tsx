import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./ui/accordion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react@0.487.0";
import { useNavigate } from "react-router-dom";

interface BillingClaim {
  id: string;
  dealer: string;
  uploadDateTime: string;
  status: string;
  roNumber: string;
  amount: string;
  dealerType: string;
  billingCode: string;
  groupId: string;
  jobs: Array<{
    id: string;
    laborOperationCode: string;
    laborHours: string;
    partNumberReplaced: string;
    partCost: string;
    failureCode: string;
    repairNarrative: string;
    recallCode: string;
    vin: string;
    repairDate: string;
    internalNotes: string;
    poNumber: string;
    jobType: string;
    createdAt: string;
    createdBy: string;
    status: string;
  }>;
}

function getStatusBadge(status: string) {
  switch (status) {
    case "new":
      return (
        <Badge className="bg-blue-500 text-white">New</Badge>
      );
    case "in-process":
      return (
        <Badge className="bg-yellow-500 text-white">
          In Process
        </Badge>
      );
    case "paid":
      return (
        <Badge className="!bg-purple-500 !text-white">
          Paid
        </Badge>
      );

    case "completed":
      return (
        <Badge className="bg-green-500 text-white">
          Completed
        </Badge>
      );
    case "rejected":
      return (
        <Badge className="bg-red-500 text-white">
          Rejected
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export default function BillingClaimDetailsPage({
  claim,
  onBack,
}: {
  claim: BillingClaim;
  onBack: () => void;
}) {
  const navigate = useNavigate();
  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-6">
        <div>
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Claims
          </Button>
        </div>
        <h1 className="text-3xl  mt-2">
          Claim Details - {claim.id}
          <span className="ml-2">
            {getStatusBadge(claim.status)}
          </span>
        </h1>
      </div>

      <Card className="blue-enhanced-card">
        <CardContent className="mt-2">
          <Accordion
            type="single"
            collapsible
            defaultValue="claim-info"
          >
            <AccordionItem value="claim-info">
              <AccordionTrigger>
                Claim Information
              </AccordionTrigger>
              <AccordionContent>
                <Card>
                  <CardContent className="mt-2">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm text-muted-foreground">
                          Dealer
                        </span>
                        <div className="text-lg">
                          {claim.dealer}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">
                          Dealer Type
                        </span>
                        <div className="text-lg">
                          {claim.dealerType}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">
                          Billing Code
                        </span>
                        <div className="text-lg">
                          {claim.billingCode}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">
                          GroupID
                        </span>
                        <div className="text-lg">
                          {claim.groupId}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">
                          RO Number
                        </span>
                        <div className="text-lg">
                          {claim.roNumber}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">
                          Upload Date
                        </span>
                        <div className="text-lg">
                          {claim.uploadDateTime}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">
                          Amount
                        </span>
                        <div className="text-lg">
                          {claim.amount}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">
                          Status
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          {getStatusBadge(claim.status)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="jobs-info">
              <AccordionTrigger>
                Jobs Information ({claim.jobs.length})
              </AccordionTrigger>

              <AccordionContent>
                {claim.jobs.length === 0 ? (
                  <div className="text-muted-foreground text-sm">
                    No jobs associated with this claim.
                  </div>
                ) : (
                  claim.jobs.map((job) => (
                    <Card key={job.id} className="mb-4">
                      <CardHeader>
                        <CardTitle>Job {job.id}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-xs text-muted-foreground">
                              Labor Operation Code
                            </span>
                            <div>{job.laborOperationCode}</div>
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">
                              Status
                            </span>
                            <div className="flex items-center gap-2 mt-1">
                              {getStatusBadge(job.status)}
                            </div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              Labor Hours
                            </span>
                            <div>{job.laborHours}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              Part Number
                            </span>
                            <div>{job.partNumberReplaced}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              Part Cost
                            </span>
                            <div>{job.partCost}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              Failure Code
                            </span>
                            <div>{job.failureCode}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              Recall Code
                            </span>
                            <div>{job.recallCode}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              VIN
                            </span>
                            <div>{job.vin}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              Repair Date
                            </span>
                            <div>{job.repairDate}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              PO Number
                            </span>
                            <div>{job.poNumber}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">
                              Job Type
                            </span>
                            <div>{job.jobType}</div>
                          </div>
                        </div>
                        {job.repairNarrative && (
                          <div className="mt-2">
                            <span className="text-xs text-muted-foreground">
                              Repair Narrative
                            </span>
                            <div className="text-sm text-muted-foreground mt-1">
                              {job.repairNarrative}
                            </div>
                          </div>
                        )}
                        {job.internalNotes && (
                          <div className="bg-muted p-3 rounded-md mt-2">
                            <span className="text-xs text-muted-foreground">
                              Internal Notes
                            </span>
                            <div className="text-sm text-muted-foreground mt-1">
                              {job.internalNotes}
                            </div>
                          </div>
                        )}
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground pt-2 border-t mt-2">
                          <span>
                            Created by: {job.createdBy}
                          </span>
                          <span>{job.createdAt}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
        <CardFooter className="flex justify-end p-4">
          <Button
            variant="secondary"
            onClick={() =>
              navigate("/generate-invoice", {
                state: { claim },
              })
            }
          >
            Generate Invoice
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}