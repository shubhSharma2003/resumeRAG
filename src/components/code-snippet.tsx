'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface CodeSnippetProps {
  code: string;
  className?: string;
}

export default function CodeSnippet({ code, className }: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      toast({
        title: 'Copied to clipboard!',
        description: 'You can now paste the code in your editor.',
      });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={cn('relative group font-code bg-card p-4 rounded-lg border text-sm', className)}>
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={handleCopy}
      >
        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
        <span className="sr-only">Copy code</span>
      </Button>
      <pre className="overflow-x-auto">
        <code className="text-card-foreground">{code}</code>
      </pre>
    </div>
  );
}
