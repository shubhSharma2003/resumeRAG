import Header from '@/components/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Briefcase } from 'lucide-react';

export default function JobsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Job Postings</h1>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Job
          </Button>
        </div>

        <div className="space-y-4">
          <Card className="flex items-center justify-center min-h-[400px] border-dashed">
              <div className="text-center text-muted-foreground p-8">
                  <Briefcase className="mx-auto h-12 w-12 mb-4" />
                  <h3 className="text-lg font-semibold">No Job Postings Yet</h3>
                  <p className="mt-2 text-sm">
                    Click "Add Job" to create your first job posting and match it against candidates.
                  </p>
              </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
