import Link from 'next/link';
import { FileText, Briefcase, Upload, Search } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/search" className="flex items-center gap-2 font-bold text-lg">
          <FileText className="h-6 w-6 text-primary" />
          <span>ResumeRAG</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/search">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/upload">
              <Upload className="mr-2 h-4 w-4" />
              Upload
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/jobs">
              <Briefcase className="mr-2 h-4 w-4" />
              Jobs
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
