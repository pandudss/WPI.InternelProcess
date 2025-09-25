import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Download, FileText, FileSpreadsheet, Calendar } from 'lucide-react';

export default function Reports() {
  const [exportFormat, setExportFormat] = useState('csv');
  const [dateRange, setDateRange] = useState('7days');

  const claimsSortedData = [
    { day: 'Mon', claims: 45 },
    { day: 'Tue', claims: 52 },
    { day: 'Wed', claims: 38 },
    { day: 'Thu', claims: 61 },
    { day: 'Fri', claims: 55 },
    { day: 'Sat', claims: 28 },
    { day: 'Sun', claims: 33 },
  ];

  const claimsAssignedData = [
    { tech: 'Mike J.', claims: 23, efficiency: 92 },
    { tech: 'Sarah W.', claims: 19, efficiency: 88 },
    { tech: 'David C.', claims: 31, efficiency: 85 },
    { tech: 'Lisa R.', claims: 15, efficiency: 95 },
    { tech: 'James W.', claims: 27, efficiency: 89 },
  ];

  const dealerUploadTrends = [
    { week: 'Week 1', uploads: 156 },
    { week: 'Week 2', uploads: 189 },
    { week: 'Week 3', uploads: 145 },
    { week: 'Week 4', uploads: 203 },
    { week: 'Week 5', uploads: 177 },
    { week: 'Week 6', uploads: 221 },
  ];

  const handleExport = () => {
    console.log(`Exporting reports as ${exportFormat} for ${dateRange}`);
    // Mock export functionality
    alert(`Exporting report as ${exportFormat.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-2">
            View performance metrics and export detailed reports.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="365days">Last year</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={exportFormat} onValueChange={setExportFormat}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">312</p>
              <p className="text-sm text-muted-foreground">Total Claims Processed</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">89%</p>
              <p className="text-sm text-muted-foreground">Processing Efficiency</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">2.3 hrs</p>
              <p className="text-sm text-muted-foreground">Avg. Processing Time</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">94%</p>
              <p className="text-sm text-muted-foreground">Dealer Response Rate</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Claims Sorted per Day */}
        <Card>
          <CardHeader>
            <CardTitle>Claims Sorted per Day</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={claimsSortedData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="claims" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Claims Assigned per Tech */}
        <Card>
          <CardHeader>
            <CardTitle>Claims Assigned per Technician</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={claimsAssignedData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tech" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="claims" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Dealer Upload Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Dealer Upload Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dealerUploadTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="uploads" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Technician Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {claimsAssignedData.map((tech, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{tech.tech}</p>
                    <p className="text-sm text-muted-foreground">{tech.claims} claims assigned</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-600">{tech.efficiency}%</p>
                    <p className="text-xs text-muted-foreground">efficiency</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Export Options</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileSpreadsheet className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium">Detailed Claims Report</p>
                    <p className="text-sm text-muted-foreground">All claim data with processing details</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Export CSV
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-medium">Performance Summary</p>
                    <p className="text-sm text-muted-foreground">Executive summary with charts</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Export PDF
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileSpreadsheet className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Dealer Communication Log</p>
                    <p className="text-sm text-muted-foreground">All communication tickets and responses</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Export CSV
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Scheduled Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Daily Claims Summary', frequency: 'Daily at 9:00 AM', status: 'Active' },
              { name: 'Weekly Performance Report', frequency: 'Monday at 8:00 AM', status: 'Active' },
              { name: 'Monthly Executive Summary', frequency: '1st of each month', status: 'Active' },
            ].map((report, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{report.name}</h4>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    {report.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{report.frequency}</p>
                <Button size="sm" variant="outline" className="w-full">
                  Configure
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}