'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb } from 'lucide-react';

const data = [
  { name: 'Common Cold', total: Math.floor(Math.random() * 200) + 50 },
  { name: 'Hypertension', total: Math.floor(Math.random() * 200) + 50 },
  { name: 'Diabetes', total: Math.floor(Math.random() * 200) + 50 },
  { name: 'Back Pain', total: Math.floor(Math.random() * 200) + 50 },
  { name: 'Anxiety', total: Math.floor(Math.random() * 200) + 50 },
  { name: 'Allergies', total: Math.floor(Math.random() * 200) + 50 },
];

export function DiagnosesChart() {
  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="font-headline">Common Diagnoses</CardTitle>
        <CardDescription>
          Top diagnoses recorded in the last 30 days.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical">
              <XAxis type="number" hide />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                width={100}
              />
               <Tooltip
                  cursor={{ fill: 'hsl(var(--muted))' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border bg-background p-2 shadow-sm">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">
                                Diagnosis
                              </span>
                              <span className="font-bold text-muted-foreground">
                                {payload[0].payload.name}
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[0.70rem] uppercase text-muted-foreground">
                                Cases
                              </span>
                              <span className="font-bold">
                                {payload[0].value}
                              </span>
                            </div>
                          </div>
                        </div>
                      )
                    }

                    return null
                  }}
                />
              <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <Alert>
          <Lightbulb className="h-4 w-4" />
          <AlertTitle className="font-headline">AI-Powered Insights</AlertTitle>
          <AlertDescription>
            <ul className="list-disc pl-4 space-y-2 mt-2">
                <li><span className="font-semibold">Anomaly Detected:</span> A 25% increase in 'Common Cold' diagnoses compared to the previous month, likely due to seasonal changes.</li>
                <li><span className="font-semibold">Opportunity:</span> 'Back Pain' cases are consistently high. Consider launching a physiotherapy workshop or info session for patients.</li>
            </ul>
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
