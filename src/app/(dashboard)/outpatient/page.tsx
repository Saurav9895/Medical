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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { FilePlus } from 'lucide-react';

const services = [
    { id: 'OP-S01', name: 'General Consultation', department: 'General Medicine', cost: '$75.00' },
    { id: 'OP-S02', name: 'Standard Blood Test', department: 'Laboratory', cost: '$150.00' },
    { id: 'OP-S03', name: 'X-Ray (Chest)', department: 'Radiology', cost: '$220.00' },
    { id: 'OP-S04', name: 'Physiotherapy Session', department: 'Rehabilitation', cost: '$100.00' },
    { id: 'OP-S05', name: 'ECG', department: 'Cardiology', cost: '$120.00' },
];

const billing = [
    { invoice: 'INV-1023', patient: 'Liam Johnson', date: '2024-05-15', amount: '$75.00', status: 'Paid' },
    { invoice: 'INV-1024', patient: 'Olivia Smith', date: '2024-05-20', amount: '$150.00', status: 'Paid' },
    { invoice: 'INV-1025', patient: 'Emma Brown', date: '2024-05-22', amount: '$340.00', status: 'Pending' },
    { invoice: 'INV-1026', patient: 'James Jones', date: '2024-05-01', amount: '$120.00', status: 'Paid' },
    { invoice: 'INV-1027', patient: 'Noah Williams', date: '2024-04-10', amount: '$220.00', status: 'Overdue' },
]

export default function OutpatientPage() {
  return (
    <>
      <PageHeader
        title="Outpatient Management"
        description="Oversee all outpatient services, billing, and reports."
      >
        <Button>
          <FilePlus className="mr-2 h-4 w-4" />
          Create Invoice
        </Button>
      </PageHeader>
      <Tabs defaultValue="services" className="w-full">
        <TabsList>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="billing">Billing & Collection</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="services">
            <div className="rounded-lg border mt-4">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Service ID</TableHead>
                            <TableHead>Service Name</TableHead>
                            <TableHead>Department</TableHead>
                            <TableHead>Cost</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {services.map((service) => (
                            <TableRow key={service.id}>
                                <TableCell>{service.id}</TableCell>
                                <TableCell className="font-medium">{service.name}</TableCell>
                                <TableCell>{service.department}</TableCell>
                                <TableCell>{service.cost}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </TabsContent>
        <TabsContent value="billing">
            <div className="rounded-lg border mt-4">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice #</TableHead>
                            <TableHead>Patient</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {billing.map((item) => (
                            <TableRow key={item.invoice}>
                                <TableCell className="font-medium">{item.invoice}</TableCell>
                                <TableCell>{item.patient}</TableCell>
                                <TableCell>{item.date}</TableCell>
                                <TableCell>{item.amount}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        item.status === 'Paid' ? 'default' :
                                        item.status === 'Pending' ? 'secondary' : 'destructive'
                                    } className={
                                        item.status === 'Paid' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 
                                        item.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' : ''
                                    }>{item.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </TabsContent>
        <TabsContent value="reports">
            <div className="text-center py-20 text-muted-foreground">
                <p>Reporting features are coming soon.</p>
            </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
