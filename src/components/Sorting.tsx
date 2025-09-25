import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ChevronLeft, ChevronRight, AlertTriangle, CheckCircle, FileText } from 'lucide-react';

export default function Sorting() {
  const [currentClaimIndex, setCurrentClaimIndex] = useState(0);
  const [selectedType, setSelectedType] = useState('');

  const claims = [
    {
      id: 'CLM-2024-001',
      roNumber: 'RO-2024-4567',
      dealer: 'ABC Motors',
      policyNumber: 'POL-789123',
      claimant: 'John Smith',
      uploadDate: '2024-09-09',
      lastPunchDate: '2024-09-08',
      amount: '$2,340.00',
      category: 'Engine',
      aiSuggestion: 'Recall',
      confidence: 95,
    },
    {
      id: 'CLM-2024-002',
      roNumber: 'RO-2024-4568',
      dealer: 'XYZ Auto',
      policyNumber: 'POL-456789',
      claimant: 'Sarah Johnson',
      uploadDate: '2024-09-09',
      lastPunchDate: '2024-09-07',
      amount: '$1,850.00',
      category: 'Transmission',
      aiSuggestion: 'Standard',
      confidence: 87,
    },
    {
      id: 'CLM-2024-003',
      roNumber: 'RO-2024-4569',
      dealer: 'Quick Fix Garage',
      policyNumber: 'POL-321654',
      claimant: 'Mike Davis',
      uploadDate: '2024-09-09',
      lastPunchDate: '2024-09-06',
      amount: '$3,200.00',
      category: 'Electrical',
      aiSuggestion: 'Complex',
      confidence: 73,
    },
    {
      id: 'CLM-2024-004',
      roNumber: 'RO-2024-4570',
      dealer: 'Premium Service',
      policyNumber: 'POL-987654',
      claimant: 'Lisa Wilson',
      uploadDate: '2024-09-09',
      lastPunchDate: '2024-09-07',
      amount: '$875.00',
      category: 'Brake System',
      aiSuggestion: 'Standard',
      confidence: 91,
    },
  ];

  const currentClaim = claims[currentClaimIndex];

  const handlePrevious = () => {
    if (currentClaimIndex > 0) {
      setCurrentClaimIndex(currentClaimIndex - 1);
      setSelectedType('');
    }
  };

  const handleNext = () => {
    if (currentClaimIndex < claims.length - 1) {
      setCurrentClaimIndex(currentClaimIndex + 1);
      setSelectedType('');
    }
  };

  const handleConfirm = () => {
    if (selectedType) {
      console.log(`Claim ${currentClaim.id} classified as ${selectedType}`);
      handleNext();
    }
  };

  const handleEscalate = () => {
    console.log(`Claim ${currentClaim.id} escalated for manual review`);
    handleNext();
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Claim Sorting</h1>
          <p className="text-muted-foreground mt-2">
            Review and classify claims using AI suggestions and manual verification.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">
            Claim {currentClaimIndex + 1} of {claims.length}
          </span>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={handlePrevious} disabled={currentClaimIndex === 0}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleNext} disabled={currentClaimIndex === claims.length - 1}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* PDF Viewer Panel */}
        <Card className="h-[600px]">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Claim Document - {currentClaim.roNumber}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="h-full">
            <div className="w-full h-[500px] bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center space-y-2">
                <FileText className="h-16 w-16 text-muted-foreground mx-auto" />
                <p className="text-lg font-medium">PDF Viewer</p>
                <p className="text-sm text-muted-foreground">
                  Claim document for {currentClaim.roNumber} would be displayed here
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Claim Information Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Claim Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">RO Number</label>
                  <p className="text-lg">{currentClaim.roNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Dealer</label>
                  <p className="text-lg">{currentClaim.dealer}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Policy Number</label>
                  <p className="text-lg">{currentClaim.policyNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Claimant</label>
                  <p className="text-lg">{currentClaim.claimant}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Claim Amount</label>
                  <p className="text-lg font-medium">{currentClaim.amount}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Category</label>
                  <Badge variant="outline">{currentClaim.category}</Badge>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Upload Date</label>
                  <p className="text-lg">{currentClaim.uploadDate}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Last Punch Date</label>
                  <p className="text-lg">{currentClaim.lastPunchDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Classification</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">AI Suggested Classification:</span>
                  <Badge className="bg-blue-500 text-white">{currentClaim.aiSuggestion}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Confidence Level:</span>
                  <span className={`font-medium ${getConfidenceColor(currentClaim.confidence)}`}>
                    {currentClaim.confidence}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manual Classification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Select Claim Type</label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Choose classification..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recall">Recall</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="complex">Complex</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex space-x-2 pt-4">
                <Button 
                  onClick={handleConfirm} 
                  disabled={!selectedType}
                  className="flex-1"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Confirm Classification
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleEscalate}
                  className="flex-1"
                >
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Escalate
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <Button 
                  variant="outline" 
                  onClick={handlePrevious} 
                  disabled={currentClaimIndex === 0}
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous Claim
                </Button>
                <span className="text-sm text-muted-foreground">
                  {currentClaimIndex + 1} / {claims.length}
                </span>
                <Button 
                  variant="outline" 
                  onClick={handleNext} 
                  disabled={currentClaimIndex === claims.length - 1}
                >
                  Next Claim
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}