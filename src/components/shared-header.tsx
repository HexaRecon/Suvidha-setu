
'use client';
import Link from 'next/link';
import { SuvidhaSetuLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ArrowRight } from 'lucide-react';

export function SharedHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <SuvidhaSetuLogo className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-semibold">
            Suvidha Setu
          </span>
        </Link>
        
        <nav className="hidden md:flex md:items-center md:gap-4">
          <Link href="/#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Features</Link>
          <Link href="/#stakeholders" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Stakeholders</Link>
          <Link href="/#pillars" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Pillars</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden md:flex">
              <Link href="/login">
                Login / Register <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
          </Button>
          <Sheet>
              <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Toggle Navigation</span>
                  </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-4 p-4">
                    <Link href="/" className="flex items-center gap-2">
                        <SuvidhaSetuLogo className="h-8 w-8 text-primary" />
                        <span className="font-headline text-xl font-semibold">
                          Suvidha Setu
                        </span>
                    </Link>
                    <nav className="mt-8 flex flex-col gap-4">
                        <Link href="/#features" className="text-lg font-medium text-foreground transition-colors hover:text-primary">Features</Link>
                        <Link href="/#stakeholders" className="text-lg font-medium text-foreground transition-colors hover:text-primary">Stakeholders</Link>
                        <Link href="/#pillars" className="text-lg font-medium text-foreground transition-colors hover:text-primary">Pillars</Link>
                    </nav>
                    <Button asChild className="mt-8">
                      <Link href="/login">Login / Register</Link>
                    </Button>
                </div>
              </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
