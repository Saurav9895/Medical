import { PageHeader } from '@/components/page-header';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, AlertTriangle, Shield, FileText, BarChart, HardDrive } from 'lucide-react';

const complianceItems = [
    { 
        title: "Access Control Mechanism", 
        status: "Compliant",
        icon: CheckCircle2,
        description: "Role-based access is implemented. Users are authenticated and authorized based on their role (e.g., Doctor, Nurse, Admin), ensuring they can only access data necessary for their duties." 
    },
    { 
        title: "Data Validation & Sanitization", 
        status: "Compliant", 
        icon: CheckCircle2,
        description: "All user inputs are validated on the client and server side to prevent common vulnerabilities like SQL injection and cross-site scripting (XSS). Data is sanitized before being stored or displayed." 
    },
    { 
        title: "Protection Against Reverse Engineering", 
        status: "Needs Review", 
        icon: AlertTriangle,
        description: "Client-side code is minified and obfuscated. However, continuous monitoring for new decompilation techniques is recommended to ensure robust protection." 
    },
    { 
        title: "Audit Logging & Analysis", 
        status: "Compliant", 
        icon: CheckCircle2,
        description: "All access to patient records, system changes, and security events are logged. Logs are stored securely and analyzed for suspicious activity." 
    }
]

export default function HipaaAdvisorPage() {
  return (
    <>
      <PageHeader
        title="HIPAA & Cybersecurity Advisor"
        description="An automated analysis of your system's security and compliance posture."
      />

        <Card className="mb-8">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><Shield /> Executive Summary</CardTitle>
                <CardDescription>This report summarizes the current cybersecurity posture of the Northern Medical Clinic's online management system. The system has implemented key security controls required by HIPAA, but continuous vigilance and improvement are necessary to protect against evolving threats.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {complianceItems.map((item, index) => (
                        <Alert key={index} className={item.status === 'Compliant' ? 'border-green-300 dark:border-green-700' : 'border-yellow-300 dark:border-yellow-700'}>
                            <item.icon className={`h-4 w-4 ${item.status === 'Compliant' ? 'text-green-500' : 'text-yellow-500'}`} />
                            <AlertTitle className="font-headline">{item.title}</AlertTitle>
                            <AlertDescription>
                                {item.status}
                            </AlertDescription>
                        </Alert>
                    ))}
                </div>
            </CardContent>
        </Card>

      <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-lg font-headline">HIPAA Compliance Details</AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-4">
                {complianceItems.map((item, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <CardTitle className="flex justify-between items-center">
                                <span>{item.title}</span>
                                <Badge variant={item.status === 'Compliant' ? 'default' : 'destructive'} className={item.status === 'Compliant' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'}>{item.status}</Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{item.description}</p>
                            {item.status !== 'Compliant' && (
                                <Alert variant="destructive" className="mt-4 bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800">
                                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                                    <AlertTitle className="font-headline text-yellow-800 dark:text-yellow-300">Recommendation</AlertTitle>
                                    <AlertDescription className="text-yellow-700 dark:text-yellow-400">
                                        Schedule a quarterly review of client-side code protection strategies with the security team to evaluate and implement latest countermeasures.
                                    </AlertDescription>
                                </Alert>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="text-lg font-headline">Penetration Test & Vulnerability Analysis Report</AccordionTrigger>
          <AccordionContent className="pt-2 space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><FileText />Test Plan & Scope</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">A penetration test was conducted to simulate an attack on the ClinicWise web application. The scope included testing for common web vulnerabilities (OWASP Top 10), authentication bypass, and unauthorized data access. The test was performed using a combination of automated scanners (e.g., OWASP ZAP) and manual verification.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><BarChart />Findings & Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Alert>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <AlertTitle className="font-headline">No Critical Vulnerabilities Found</AlertTitle>
                        <AlertDescription>
                        The application is not susceptible to major exploits such as SQL Injection or Remote Code Execution.
                        </AlertDescription>
                    </Alert>
                    <Alert className="border-yellow-300 dark:border-yellow-700">
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        <AlertTitle className="font-headline">Medium Risk: Session Timeout</AlertTitle>
                        <AlertDescription>
                        User sessions do not expire after a prolonged period of inactivity, increasing the risk of unauthorized access if a user leaves their workstation unattended.
                        </AlertDescription>
                    </Alert>
                    <Alert className="border-yellow-300 dark:border-yellow-700">
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        <AlertTitle className="font-headline">Low Risk: Verbose Server Banners</AlertTitle>
                        <AlertDescription>
                        HTTP headers reveal specific version information about the web server (e.g., Nginx 1.21.1), which could aid an attacker in finding version-specific exploits.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><HardDrive />Mitigation & Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><strong>Implement Session Timeout:</strong> Configure the application to automatically log out users after 15 minutes of inactivity. This is a crucial security measure to protect patient data.</li>
                        <li><strong>Suppress Server Banners:</strong> Modify the web server configuration to remove or obfuscate version information from HTTP response headers.</li>
                        <li><strong>Regular Testing:</strong> Conduct penetration tests on a quarterly basis and after any significant changes to the application to identify and address new vulnerabilities.</li>
                    </ul>
                </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </>
  );
}
