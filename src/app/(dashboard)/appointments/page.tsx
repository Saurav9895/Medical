"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CalendarPlus, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const appointmentsByDate = {
    "2024-06-12": [
      { time: '09:00 AM', patient: 'Liam Johnson', avatar: { src: 'https://placehold.co/40x40.png', hint: 'man portrait' }, type: 'Consultation', doctor: 'Dr. Davis' },
      { time: '10:30 AM', patient: 'Olivia Smith', avatar: { src: 'https://placehold.co/40x40.png', hint: 'woman portrait' }, type: 'Follow-up', doctor: 'Dr. Miller' },
      { time: '02:00 PM', patient: 'James Jones', avatar: { src: 'https://placehold.co/40x40.png', hint: 'man glasses' }, type: 'Check-up', doctor: 'Dr. Sharma' },
    ],
    "2024-06-15": [
        { time: '11:00 AM', patient: 'Emma Brown', avatar: { src: 'https://placehold.co/40x40.png', hint: 'woman smiling' }, type: 'Consultation', doctor: 'Dr. Sharma' },
    ],
  };

export default function AppointmentsPage() {
    const [date, setDate] = useState<Date | undefined>(new Date('2024-06-12T12:00:00.000Z'))
    const selectedDateString = date ? date.toISOString().split('T')[0] : '';
    const selectedAppointments = appointmentsByDate[selectedDateString as keyof typeof appointmentsByDate] || [];

    const isToday = (d: Date) => {
        const today = new Date();
        return d.getDate() === today.getDate() &&
               d.getMonth() === today.getMonth() &&
               d.getFullYear() === today.getFullYear();
    }


  return (
    <>
      <PageHeader
        title="Appointment Scheduling"
        description="Manage and view patient appointments."
      >
        <Button>
          <CalendarPlus className="mr-2 h-4 w-4" />
          New Appointment
        </Button>
      </PageHeader>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <Card>
                <CardContent className="p-0">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="p-0"
                        classNames={{
                            root: "w-full",
                            months: "w-full",
                            month: "w-full",
                            table: "w-full",
                            head_row: "w-full",
                            row: "w-full",
                            caption_label: "font-headline",
                            day_selected: "bg-primary text-primary-foreground hover:bg-primary/90 focus:bg-primary/90",
                            day_today: "bg-accent text-accent-foreground",
                        }}
                    />
                </CardContent>
            </Card>
        </div>
        <div>
            <Card className="h-full">
                <CardHeader>
                    <CardTitle className="font-headline">
                        {date && isToday(date) ? "Today's Schedule" : `Schedule for ${date ? date.toLocaleDateString() : '...'}`}
                    </CardTitle>
                    <CardDescription>
                        {selectedAppointments.length} appointments scheduled.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {selectedAppointments.length > 0 ? (
                            selectedAppointments.map((appt, index) => (
                                <div key={index} className="flex items-start gap-4 p-3 bg-secondary/50 rounded-lg">
                                    <Avatar className="h-10 w-10 border">
                                        <AvatarImage src={appt.avatar.src} alt={appt.patient} data-ai-hint={appt.avatar.hint}/>
                                        <AvatarFallback>{appt.patient.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{appt.patient}</p>
                                        <p className="text-sm text-muted-foreground">{appt.doctor}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Badge variant="outline">{appt.type}</Badge>
                                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                <Clock className="h-3 w-3" />
                                                {appt.time}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-muted-foreground py-10">
                                <p>No appointments scheduled for this day.</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  )
}
