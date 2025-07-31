import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PackagePlus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const inventory = [
    { id: 'MED-001', name: 'Paracetamol 500mg', stock: 120, capacity: 200, status: 'In Stock' },
    { id: 'MED-002', name: 'Amoxicillin 250mg', stock: 30, capacity: 150, status: 'Low Stock' },
    { id: 'MED-003', name: 'Ibuprofen 200mg', stock: 180, capacity: 200, status: 'In Stock' },
    { id: 'MED-004', name: 'Lisinopril 10mg', stock: 0, capacity: 100, status: 'Out of Stock' },
    { id: 'MED-005', name: 'Metformin 500mg', stock: 85, capacity: 120, status: 'In Stock' },
    { id: 'MED-006', name: 'Atorvastatin 20mg', stock: 15, capacity: 80, status: 'Low Stock' },
];

export default function PharmacyPage() {
  return (
    <>
      <PageHeader
        title="Pharmacy Management"
        description="Monitor and manage medication inventory and prescriptions."
      >
        <Button>
          <PackagePlus className="mr-2 h-4 w-4" />
          Add New Medication
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Medications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{inventory.length}</div>
            <p className="text-xs text-muted-foreground">different types of medication</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Items with Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{inventory.filter(i => i.status === 'Low Stock').length}</div>
            <p className="text-xs text-muted-foreground">needs immediate restocking</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{inventory.filter(i => i.status === 'Out of Stock').length}</div>
            <p className="text-xs text-muted-foreground">currently unavailable</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Prescriptions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">14</div>
            <p className="text-xs text-muted-foreground">waiting for fulfillment</p>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Medication ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Stock Level</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={(item.stock / item.capacity) * 100} className="w-[100px]" />
                    <span className="text-muted-foreground text-sm">{item.stock} / {item.capacity}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={
                      item.status === 'In Stock' ? 'default' :
                      item.status === 'Low Stock' ? 'secondary' : 'destructive'
                  } className={
                      item.status === 'In Stock' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                      item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' : ''
                  }>
                    {item.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
