
'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { useToast } from '@/hooks/use-toast';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handlePermissionError = (error: any) => {
      // In a real environment, we'd log this or show a specific dev overlay
      // For now, we use the toast for contextual feedback.
      toast({
        title: "Security Rule Denied",
        description: `Operation: ${error.context.operation} on ${error.context.path}`,
        variant: "destructive",
      });
    };

    errorEmitter.on('permission-error', handlePermissionError);
    return () => {
      errorEmitter.off('permission-error', handlePermissionError);
    };
  }, [toast]);

  return null;
}
