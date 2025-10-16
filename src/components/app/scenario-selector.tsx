import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Briefcase, HeartCrack, Sparkles, Wind } from "lucide-react";

interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const scenarios: Scenario[] = [
  {
    id: "加班崩溃",
    title: "Work Burnout",
    description: "Feeling overwhelmed and exhausted from overworking.",
    icon: Briefcase,
  },
  {
    id: "失恋失眠",
    title: "Post-Breakup Insomnia",
    description: "Struggling to sleep after a painful breakup.",
    icon: HeartCrack,
  },
  {
    id: "考前焦虑",
    title: "Pre-Exam Anxiety",
    description: "Stress and anxiety before an important exam.",
    icon: BrainCircuit,
  },
  {
    id: "社交恐惧",
    title: "Social Anxiety",
    description: "Feeling fearful or anxious in social situations.",
    icon: Wind,
  },
];

interface ScenarioSelectorProps {
  onSelect: (scenario: string) => void;
  isLoading: boolean;
}

export function ScenarioSelector({ onSelect, isLoading }: ScenarioSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {scenarios.map((scenario) => (
        <Card key={scenario.id} className="group transition-all duration-300 hover:shadow-lg hover:border-primary/50 bg-card/80">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle className="flex items-center gap-3 mb-2 font-headline">
                  <scenario.icon className="w-6 h-6 text-primary" />
                  {scenario.title}
                </CardTitle>
                <CardDescription>{scenario.description}</CardDescription>
              </div>
              <Button
                onClick={() => onSelect(scenario.id)}
                disabled={isLoading}
                className="shrink-0"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Generate
              </Button>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
