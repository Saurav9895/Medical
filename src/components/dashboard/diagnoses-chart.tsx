
'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb } from 'lucide-react';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const data = [
  { name: 'Common Cold', total: 186 },
  { name: 'Hypertension', total: 150 },
  { name: 'Diabetes', total: 120 },
  { name: 'Back Pain', total: 190 },
  { name: 'Anxiety', total: 130 },
  { name: 'Allergies', total: 140 },
];

const chartConfig = {
    total: {
      label: 'Cases',
      color: 'hsl(var(--chart-1))',
    },
  };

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
          <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical" accessibilityLayer>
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
                    content={<ChartTooltipContent />}
                  />
                <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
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
