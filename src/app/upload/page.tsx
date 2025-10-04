'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { UploadCloud, Loader2, FileCheck2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { extractResume, Resume } from '@/ai/flows/extract-resume-flow';

type UploadState = 'idle' | 'uploading' | 'processing' | 'success';

function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadState, setUploadState] = useState<UploadState>('idle');
  const { toast } = useToast();
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setUploadState('idle');
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
  };
  
  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
      setUploadState('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select a resume file to upload.',
      });
      return;
    }

    try {
      setUploadState('uploading');
      const resumeDataUri = await fileToDataUri(file);
      
      setUploadState('processing');
      const extractedData = await extractResume(resumeDataUri);

      // In a real app, you would save this data to a database and get an ID.
      // For now, we'll pass the data through query params for demonstration.
      // This has limitations on data size.
      const candidateId = extractedData.name.toLowerCase().replace(/\s+/g, '-');
      
      // We need to store this somewhere to be retrieved on the candidate page.
      // For now, we'll use localStorage as a temporary mock database.
      localStorage.setItem(`candidate_${candidateId}`, JSON.stringify(extractedData));
      
      setUploadState('success');
      toast({
        title: 'Resume Processed Successfully!',
        description: `Extracted data for ${extractedData.name}.`,
      });

      router.push(`/candidates/${candidateId}`);

    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Could not process the resume. Please try again.',
      });
      setUploadState('idle');
    }
  };

  const isProcessing = uploadState === 'uploading' || uploadState === 'processing';

  const getButtonText = () => {
    switch (uploadState) {
      case 'uploading':
        return 'Uploading...';
      case 'processing':
        return 'Processing with AI...';
      case 'success':
        return 'Done!';
      default:
        return 'Upload and Process';
    }
  };
  
  const getDropzoneContent = () => {
    if (file) {
      return (
        <div className="flex flex-col items-center justify-center text-center">
            <FileCheck2 className="w-10 h-10 mb-4 text-green-500" />
            <p className="font-semibold">{file.name}</p>
            <p className="text-xs text-muted-foreground">{ (file.size / 1024).toFixed(2) } KB</p>
            <p className="mt-4 text-sm text-muted-foreground">Click the button below to process.</p>
        </div>
      );
    }
    return (
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadCloud className="w-10 h-10 mb-4 text-muted-foreground" />
            <p className="mb-2 text-sm text-muted-foreground">
                <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">PDF, DOCX, or TXT</p>
        </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Upload Resumes</CardTitle>
              <CardDescription>
                Upload a resume to automatically extract candidate information using AI.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="flex items-center justify-center w-full">
                  <label
                    htmlFor="dropzone-file"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-secondary transition-colors"
                  >
                    {getDropzoneContent()}
                    <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.doc,.docx,.txt" disabled={isProcessing}/>
                  </label>
                </div>
                <Button type="submit" className="w-full" disabled={!file || isProcessing}>
                  {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {getButtonText()}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}