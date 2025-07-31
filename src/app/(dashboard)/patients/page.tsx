"use client";

import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form";
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Search, UserPlus } from 'lucide-react';

const patients = [
  { id: 'NMC-001', name: 'Liam Johnson', avatar: { src: 'https://placehold.co/40x40.png', hint: 'man portrait' }, age: 34, gender: 'Male', lastVisit: '2024-05-15', status: 'Active' },
  { id: 'NMC-002', name: 'Olivia Smith', avatar: { src: 'https://placehold.co/40x40.png', hint: 'woman portrait' }, age: 28, gender: 'Female', lastVisit: '2024-05-20', status: 'Active' },
  { id: 'NMC-003', name: 'Noah Williams', avatar: { src: 'https://placehold.co/40x40.png', hint: 'young man' }, age: 45, gender: 'Male', lastVisit: '2024-04-10', status: 'Inactive' },
  { id: 'NMC-004', name: 'Emma Brown', avatar: { src: 'https://placehold.co/40x40.png', hint: 'woman smiling' }, age: 22, gender: 'Female', lastVisit: '2024-05-22', status: 'Active' },
  { id: 'NMC-005', name: 'James Jones', avatar: { src: 'https://placehold.co/40x40.png', hint: 'man glasses' }, age: 51, gender: 'Male', lastVisit: '2024-05-01', status: 'Active' },
  { id: 'NMC-006', name: 'Sophia Davis', avatar: { src: 'https://placehold.co/40x40.png', hint: 'woman thinking' }, age: 62, gender: 'Female', lastVisit: '2024-03-18', status: 'Inactive' },
];

const patientFormSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    dob: z.string().min(1, "Date of birth is required"),
    gender: z.string().min(1, "Gender is required"),
    contact: z.string().min(1, "Contact number is required"),
    address: z.string().min(1, "Address is required"),
    insuranceProvider: z.string().min(1, "Insurance provider is required"),
    insurancePolicy: z.string().min(1, "Policy number is required"),
  });
  
type PatientFormValues = z.infer<typeof patientFormSchema>;

export default function PatientsPage() {
    const [open, setOpen] = useState(false);
    const form = useForm<PatientFormValues>({
        resolver: zodResolver(patientFormSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            dob: "",
            gender: "",
            contact: "",
            address: "",
            insuranceProvider: "",
            insurancePolicy: "",
        },
    });

    function onSubmit(data: PatientFormValues) {
        console.log(data);
        setOpen(false);
        form.reset();
    }


  return (
    <>
      <PageHeader
        title="Patient Management"
        description="Search, view, and manage patient records."
      >
        <div className="flex items-center gap-2">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search patients..." className="pl-8" />
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Register New Patient
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                    <DialogTitle className="font-headline">Register New Patient</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to add a new patient to the system.
                    </DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="firstName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>First Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="John" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="lastName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Last Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Doe" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="dob"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Date of Birth</FormLabel>
                                    <FormControl>
                                        <Input type="date" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="gender"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Gender</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Male / Female / Other" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="contact"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Contact Number</FormLabel>
                                <FormControl>
                                    <Input placeholder="(123) 456-7890" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="address"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Address</FormLabel>
                                <FormControl>
                                    <Input placeholder="123 Main St, Anytown, USA" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="insuranceProvider"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Insurance Provider</FormLabel>
                                    <FormControl>
                                        <Input placeholder="HealthCare Inc." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="insurancePolicy"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Policy Number</FormLabel>
                                    <FormControl>
                                        <Input placeholder="HCI123456789" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <DialogFooter className="pt-4">
                            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                            <Button type="submit">Register Patient</Button>
                        </DialogFooter>
                    </form>
                    </Form>
                </DialogContent>
            </Dialog>
        </div>
      </PageHeader>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Patient ID</TableHead>
              <TableHead className="hidden sm:table-cell">Age</TableHead>
              <TableHead className="hidden sm:table-cell">Gender</TableHead>
              <TableHead className="hidden md:table-cell">Last Visit</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={patient.avatar.src} alt={patient.name} data-ai-hint={patient.avatar.hint} />
                      <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{patient.name}</span>
                  </div>
                </TableCell>
                <TableCell>{patient.id}</TableCell>
                <TableCell className="hidden sm:table-cell">{patient.age}</TableCell>
                <TableCell className="hidden sm:table-cell">{patient.gender}</TableCell>
                <TableCell className="hidden md:table-cell">{patient.lastVisit}</TableCell>
                <TableCell>
                  <Badge variant={patient.status === 'Active' ? 'default' : 'secondary'} className={patient.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : ''}>
                    {patient.status}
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
