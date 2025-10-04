import Header from '@/components/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search as SearchIcon } from 'lucide-react';

export default function SearchPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Search Resumes</CardTitle>
              <CardDescription>
                Ask questions about candidates or search for specific skills and experience.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex gap-2">
                <Input
                  type="search"
                  placeholder="e.g., 'Who has experience with Next.js and Tailwind CSS?'"
                  className="flex-grow"
                />
                <Button type="submit">
                  <SearchIcon className="mr-2 h-4 w-4" />
                  Search
                </Button>
              </form>
            </CardContent>
          </Card>
          
          <div className="space-y-4">
            <Card className="flex items-center justify-center min-h-[400px] border-dashed">
                <div className="text-center text-muted-foreground">
                    <SearchIcon className="mx-auto h-12 w-12 mb-4" />
                    <h3 className="text-lg font-semibold">Search Results</h3>
                    <p className="text-sm">
                        Your search results will appear here.
                    </p>
                </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
