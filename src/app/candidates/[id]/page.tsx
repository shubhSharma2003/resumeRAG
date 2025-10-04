'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { FileText, Briefcase, GraduationCap, Loader2 } from 'lucide-react';
import type { Resume } from '@/ai/flows/extract-resume-flow';

function getInitials(name: string) {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
}

export default function CandidatePage({ params }: { params: { id: string } }) {
  const [candidate, setCandidate] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would fetch candidate data from your database based on params.id.
    // We are using localStorage as a temporary mock database.
    const storedData = localStorage.getItem(`candidate_${params.id}`);
    if (storedData) {
      try {
        const parsedData: Resume = JSON.parse(storedData);
        setCandidate(parsedData);
      } catch (error) {
        console.error("Failed to parse candidate data from localStorage", error);
      }
    }
    setLoading(false);
  }, [params.id]);

  if (loading) {
      return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </main>
        </div>
      )
  }

  if (!candidate) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-2xl font-bold">Candidate Not Found</h1>
                    <p className="text-muted-foreground mt-2">
                        Could not find data for this candidate. It might not have been processed correctly.
                    </p>
                </div>
            </main>
        </div>
    )
  }
  
  const initials = getInitials(candidate.name);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-start sm:gap-6">
              <Avatar className="h-24 w-24 text-3xl">
                <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${candidate.name}`} />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1 mt-4 sm:mt-0">
                <CardTitle className="text-4xl">{candidate.name}</CardTitle>
                <CardDescription className="text-base mt-2">
                  {candidate.email} &bull; {candidate.phone}
                </CardDescription>
                <div className="flex flex-wrap gap-2 mt-4">
                  {candidate.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8">
              <div>
                <h3 className="flex items-center text-xl font-semibold mb-2">
                  <FileText className="mr-2 h-5 w-5" /> Summary
                </h3>
                <Separator />
                <p className="text-muted-foreground mt-4">{candidate.summary}</p>
              </div>

              <div>
                <h3 className="flex items-center text-xl font-semibold mb-2">
                  <Briefcase className="mr-2 h-5 w-5" /> Work Experience
                </h3>
                <Separator />
                <div className="space-y-6 mt-4">
                  {candidate.experience.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-semibold">{exp.role}</h4>
                        <p className="text-sm text-muted-foreground">{exp.period}</p>
                      </div>
                      <p className="text-sm text-muted-foreground font-medium">{exp.company}</p>
                      <p className="text-sm text-muted-foreground mt-1">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="flex items-center text-xl font-semibold mb-2">
                  <GraduationCap className="mr-2 h-5 w-5" /> Education
                </h3>
                <Separator />
                <div className="space-y-4 mt-4">
                  {candidate.education.map((edu, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-semibold">{edu.degree}</h4>
                        <p className="text-sm text-muted-foreground">{edu.period}</p>
                      </div>
                      <p className="text-sm text-muted-foreground font-medium">{edu.university}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}