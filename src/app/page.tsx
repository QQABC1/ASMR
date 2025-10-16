"use client";

import { useState } from 'react';
import type { GenerationResult } from '@/app/actions';
import { getGeneration } from '@/app/actions';
import { useToast } from "@/hooks/use-toast";
import { Header } from '@/components/app/header';
import { ScenarioSelector } from '@/components/app/scenario-selector';
import { GenerationResultDisplay } from '@/components/app/generation-result';
import { LoadingSpinner } from '@/components/app/loading-spinner';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const { toast } = useToast();

  const handleScenarioSelect = async (scenario: string) => {
    setIsLoading(true);
    setResult(null);
    setSelectedScenario(scenario);

    try {
      const generationResult = await getGeneration(scenario);
      setResult(generationResult);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <section className="text-center mb-12 animate-in fade-in duration-500">
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight mb-4">
            Find Your Inner Calm
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose a scenario to generate a personalized ASMR soundscape, designed to bring you peace and relaxation.
          </p>
        </section>

        <ScenarioSelector onSelect={handleScenarioSelect} isLoading={isLoading} />

        {isLoading && (
          <div className="flex justify-center items-center mt-12">
            <LoadingSpinner />
          </div>
        )}

        {result && !isLoading && (
          <div className="mt-12 animate-in fade-in-0 duration-1000">
             <GenerationResultDisplay result={result} scenario={selectedScenario!} />
          </div>
        )}
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>Created with Sound Embrace</p>
      </footer>
    </div>
  );
}
