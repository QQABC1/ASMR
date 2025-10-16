import type { GenerationResult } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Brain, Drama, Headphones, ListMusic, Mic, Sparkles, Volume2, Clapperboard } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface GenerationResultDisplayProps {
  result: GenerationResult;
  scenario: string;
}

const InfoCard = ({ icon, title, content }: { icon: React.ElementType, title: string, content: string | string[] }) => {
  const Icon = icon;
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <h4 className="font-semibold font-headline">{title}</h4>
        {Array.isArray(content) ? (
          <ul className="list-disc pl-5 mt-1 space-y-1 text-sm text-muted-foreground">
            {content.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">{content}</p>
        )}
      </div>
    </div>
  );
};


export function GenerationResultDisplay({ result, scenario }: GenerationResultDisplayProps) {
  const { persona, script } = result;

  const formatScript = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.trim() === '') return <br key={index} />;
      if (line.includes('[Sound:')) {
        const parts = line.split(/(\[Sound:.*?\])/);
        return (
          <p key={index} className="my-2 text-muted-foreground italic">
            {parts.map((part, i) => 
              part.match(/(\[Sound:.*?\])/) ? (
                <Badge key={i} variant="secondary" className="mx-1 bg-accent/50 text-accent-foreground not-italic">
                  <Headphones className="w-3 h-3 mr-1.5" />
                  {part.replace('[Sound:', '').replace(']', '').trim()}
                </Badge>
              ) : (
                part
              )
            )}
          </p>
        );
      }
      return <p key={index} className="mb-2 leading-relaxed">{line}</p>;
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-headline">Your Personal Soundscape</h2>
        <p className="text-muted-foreground mt-2">For the scenario: <Badge variant="outline">{scenario}</Badge></p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline"><Sparkles className="text-primary"/> Persona & Strategy</CardTitle>
              <CardDescription>An AI-crafted persona to guide you towards tranquility.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <InfoCard icon={Drama} title={persona.personaDesign.roleName} content={persona.personaDesign.rolePersonality} />
              <InfoCard icon={Mic} title="Vocal Style" content={persona.personaDesign.toneStyle} />
              <Separator />
              <InfoCard icon={Brain} title="Therapeutic Goal" content={persona.therapeuticStrategy.coreTherapeuticInfo} />
              <InfoCard icon={ListMusic} title="Content Outline" content={[persona.contentFramework.openingRemarks, ...persona.contentFramework.mainContent.split('\n').filter(l => l.trim()), persona.contentFramework.closingStatement]} />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline"><Volume2 className="text-primary"/> Execution Guidance</CardTitle>
              <CardDescription>Suggestions for bringing this script to life.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <InfoCard icon={Headphones} title="Ambient Sounds" content={persona.soundEffectSuggestions.ambientSoundEffects} />
               <InfoCard icon={Headphones} title="Interactive Sounds" content={persona.soundEffectSuggestions.interactiveSoundEffects} />
               <InfoCard icon={Clapperboard} title="Rhythm" content={persona.soundEffectSuggestions.rhythmSuggestions} />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline"><Mic className="text-primary"/> ASMR Script</CardTitle>
              <CardDescription>A 2-3 minute dialogue for your relaxation session.</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[720px] w-full p-4 border rounded-md bg-background">
                <div className="prose prose-sm dark:prose-invert max-w-none">{formatScript(script.script)}</div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
