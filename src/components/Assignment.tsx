import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Checkbox } from './ui/checkbox';
import { UserCheck, Filter, Users } from 'lucide-react';

export default function Assignment() {
  const [selectedClaims, setSelectedClaims] = useState<string[]>([]);
  const [dealerFilter, setDealerFilter] = useState('all-dealers');
  const [typeFilter, setTypeFilter] = useState('all-types');

  const claims = [
    {
      id: 'CLM-2024-001',
      dealer: 'ABC Motors',
      policyNumber: 'POL-789123',
      claimant: 'John Smith',
      type: 'Recall',
      amount: '$2,340.00',
      uploadDate: '2024-09-09',
      status: 'Classified',
    },
    {
      id: 'CLM-2024-002',
      dealer: 'XYZ Auto',
      policyNumber: 'POL-456789',
      claimant: 'Sarah Johnson',
      type: 'Standard',
      amount: '$1,850.00',
      uploadDate: '2024-09-09',
      status: 'Classified',
    },
    {
      id: 'CLM-2024-003',
      dealer: 'Quick Fix Garage',
      policyNumber: 'POL-321654',
      claimant: 'Mike Davis',
      type: 'Complex',
      amount: '$3,200.00',
      uploadDate: '2024-09-08',
      status: 'Classified',
    },
    {
      id: 'CLM-2024-004',
      dealer: 'Premium Service',
      policyNumber: 'POL-987654',
      claimant: 'Lisa Wilson',
      type: 'Standard',
      amount: '$875.00',
      uploadDate: '2024-09-08',
      status: 'Classified',
    },
    {
      id: 'CLM-2024-005',
      dealer: 'City Motors',
      policyNumber: 'POL-567890',
      claimant: 'Robert Brown',
      type: 'Recall',
      amount: '$4,125.00',
      uploadDate: '2024-09-07',
      status: 'Classified',
    },
    {
      id: 'CLM-2024-006',
      dealer: 'ABC Motors',
      policyNumber: 'POL-234567',
      claimant: 'Emily Garcia',
      type: 'Standard',
      amount: '$1,650.00',
      uploadDate: '2024-09-07',
      status: 'Classified',
    },
  ];

  const technicians = [
    { id: 'tech1', name: 'Mike Johnson', workload: 12, specialty: 'Recall' },
    { id: 'tech2', name: 'Sarah Williams', workload: 8, specialty: 'Standard' },
    { id: 'tech3', name: 'David Chen', workload: 15, specialty: 'Complex' },
    { id: 'tech4', name: 'Lisa Rodriguez', workload: 6, specialty: 'Standard' },
    { id: 'tech5', name: 'James Wilson', workload: 10, specialty: 'Recall' },
  ];

  const dealers = [...new Set(claims.map(claim => claim.dealer))];
  const types = [...new Set(claims.map(claim => claim.type))];

  const filteredClaims = claims.filter(claim => {
    return (!dealerFilter || dealerFilter === 'all-dealers' || claim.dealer === dealerFilter) &&
           (!typeFilter || typeFilter === 'all-types' || claim.type === typeFilter);
  });

  const handleClaimSelection = (claimId: string, checked: boolean) => {
    if (checked) {
      setSelectedClaims([...selectedClaims, claimId]);
    } else {
      setSelectedClaims(selectedClaims.filter(id => id !== claimId));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedClaims(filteredClaims.map(claim => claim.id));
    } else {
      setSelectedClaims([]);
    }
  };

  const handleAssignment = (techId: string) => {
    if (selectedClaims.length > 0) {
      console.log(`Assigning claims ${selectedClaims.join(', ')} to technician ${techId}`);
      setSelectedClaims([]);
    }
  };

  const getWorkloadColor = (workload: number) => {
    if (workload <= 8) return 'text-green-600';
    if (workload <= 12) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Recall': return 'bg-blue-500 text-white';
      case 'Standard': return 'bg-green-500 text-white';
      case 'Complex': return 'bg-orange-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Claim Assignment</h1>
          <p className="text-muted-foreground mt-2">
            Assign classified claims to technicians based on workload and expertise.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {selectedClaims.length} claims selected
          </span>
        </div>
      </div>

      {/* Technician Workload Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <UserCheck className="h-5 w-5" />
            <span>Technician Workload</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {technicians.map((tech) => (
              <div key={tech.id} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{tech.name}</span>
                  <span className={`text-sm font-medium ${getWorkloadColor(tech.workload)}`}>
                    {tech.workload}
                  </span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {tech.specialty} Specialist
                </Badge>
                {selectedClaims.length > 0 && (
                  <Button 
                    size="sm" 
                    className="w-full" 
                    onClick={() => handleAssignment(tech.id)}
                  >
                    Assign
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Dealer</label>
              <Select value={dealerFilter} onValueChange={setDealerFilter}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="All Dealers" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-dealers">All Dealers</SelectItem>
                  {dealers.map((dealer) => (
                    <SelectItem key={dealer} value={dealer}>{dealer}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Claim Type</label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-types">All Types</SelectItem>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button 
                variant="outline" 
                onClick={() => {
                  setDealerFilter('all-dealers');
                  setTypeFilter('all-types');
                }}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Unassigned Claims Table */}
      <Card>
        <CardHeader>
          <CardTitle>Unassigned Claims</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox 
                    checked={selectedClaims.length === filteredClaims.length && filteredClaims.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Claim ID</TableHead>
                <TableHead>Claimant</TableHead>
                <TableHead>Dealer</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Upload Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClaims.map((claim) => (
                <TableRow key={claim.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedClaims.includes(claim.id)}
                      onCheckedChange={(checked) => handleClaimSelection(claim.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{claim.id}</TableCell>
                  <TableCell>{claim.claimant}</TableCell>
                  <TableCell>{claim.dealer}</TableCell>
                  <TableCell>
                    <Badge className={getTypeColor(claim.type)}>
                      {claim.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{claim.amount}</TableCell>
                  <TableCell>{claim.uploadDate}</TableCell>
                  <TableCell>
                    <Badge className="bg-blue-500 text-white">
                      {claim.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Assignment Actions */}
      {selectedClaims.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Assign Selected Claims</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technicians.map((tech) => (
                <Button
                  key={tech.id}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-start space-y-2"
                  onClick={() => handleAssignment(tech.id)}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-medium">{tech.name}</span>
                    <span className={`text-sm ${getWorkloadColor(tech.workload)}`}>
                      {tech.workload} claims
                    </span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {tech.specialty}
                  </Badge>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}