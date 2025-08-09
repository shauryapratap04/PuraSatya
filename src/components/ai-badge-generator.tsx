"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { getCleanLabelBadge } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { BadgeCheck, Wand2, Loader2 } from 'lucide-react';

const initialState = {
  badgeText: '',
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Badge
        </>
      )}
    </Button>
  );
}

export default function AiBadgeGenerator() {
  const [state, formAction] = useFormState(getCleanLabelBadge, initialState);

  return (
    <section id="ai-badge" className="py-24">
      <div className="container max-w-4xl mx-auto px-4">
        <Card className="bg-secondary border-primary/20">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl md:text-4xl text-primary">AI-Powered Clean Label Badge</CardTitle>
            <CardDescription className="font-code text-lg max-w-2xl mx-auto">
              Our AI analyzes an ingredient list to generate a "Clean Label" badge, highlighting compliance with standards like no artificial additives or GMOs.
            </CardDescription>
          </CardHeader>
          <form action={formAction}>
            <CardContent>
              <Textarea
                name="ingredients"
                placeholder="e.g., Peanuts, Dark Chocolate (Cocoa, Cocoa Butter), Sea Salt, Dates..."
                rows={6}
                className="bg-background focus:border-primary"
              />
              {state.error && <p className="text-destructive mt-2 text-sm">{state.error}</p>}
            </CardContent>
            <CardFooter className="flex justify-center">
              <SubmitButton />
            </CardFooter>
          </form>

          {state.badgeText && (
            <div className="p-6 pt-0">
              <div className="mt-6 border-2 border-dashed border-accent rounded-lg p-6 text-center bg-background">
                <h3 className="font-headline text-2xl text-primary mb-4">Your Clean Label Badge:</h3>
                <div className="flex items-center justify-center gap-4">
                    <BadgeCheck className="w-12 h-12 text-green-500 flex-shrink-0" />
                    <p className="text-lg font-code text-foreground">{state.badgeText}</p>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
