import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Activity,
  CalendarPlus,
  DollarSign,
  Users,
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { VisitsChart } from '@/components/dashboard/visits-chart';
import { DiagnosesChart } from '@/components/dashboard/diagnoses-chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const recentActivities = [
  {
    name: "Liam Johnson",
    action: "registered as a new patient.",
    avatar: "https://placehold.co/40x40.png",
    hint: "man portrait",
    time: "5m ago",
  },
  {
    name: "Olivia Smith",
    action: "had an appointment with Dr. Davis.",
    avatar: "https://placehold.co/40x40.png",
    hint: "woman portrait",
    time: "1h ago",
  },
  {
    name: "Noah Williams",
    action: "had lab results updated.",
    avatar: "https://placehold.co/40x40.png",
    hint: "young man",
    time: "3h ago",
  },
    {
    name: "Emma Brown",
    action: "rescheduled an appointment.",
    avatar: "https://placehold.co/40x40.png",
    hint: "woman smiling",
    time: "1d ago",
  },
  {
    name: "James Jones",
    action: "paid an outstanding invoice.",
    avatar: "https://placehold.co/40x40.png",
    hint: "man glasses",
    time: "2d ago",
  },
]

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Welcome, Dr. Sharma!"
        description="Here's a summary of your clinic's activity today."
      >
        <Button>
          <CalendarPlus className="mr-2 h-4 w-4" />
          New Appointment
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$45,231.89"
          icon={DollarSign}
          description="+20.1% from last month"
        />
        <StatCard
          title="Active Patients"
          value="+2350"
          icon={Users}
          description="+180.1% from last month"
        />
        <StatCard
          title="Appointments"
          value="42"
          icon={CalendarPlus}
          description="2 scheduled for today"
        />
        <StatCard
          title="Engagement Rate"
          value="82%"
          icon={Activity}
          description="Patient portal activity"
        />
      </div>

      <div className="mt-8 grid gap-4 grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <VisitsChart />
        </div>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Recent Activity</CardTitle>
                <CardDescription>An overview of recent patient interactions.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={activity.avatar} alt="Avatar" data-ai-hint={activity.hint} />
                        <AvatarFallback>{activity.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">
                            <span className="font-semibold">{activity.name}</span> {activity.action}
                        </p>
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                    </div>
                ))}
                </div>
            </CardContent>
        </Card>
      </div>
      <div className="mt-8">
        <DiagnosesChart />
      </div>
    </>
  );
}
