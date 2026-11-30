import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface BioToggleProps {
  shortBio: string;
  longBio: string[];
}

export function BioToggle({ shortBio, longBio }: BioToggleProps) {
  return (
    <Tabs defaultValue="short" className="w-full">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          About
        </span>
        <TabsList aria-label="Bio length">
          <TabsTrigger value="short">Short</TabsTrigger>
          <TabsTrigger value="long">Long</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="short" className="mt-0">
        <p className="text-[15px] leading-7 text-muted-foreground">{shortBio}</p>
      </TabsContent>
      <TabsContent value="long" className="mt-0 space-y-4">
        {longBio.map((paragraph, index) => (
          <p key={index} className="text-[15px] leading-7 text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </TabsContent>
    </Tabs>
  );
}
