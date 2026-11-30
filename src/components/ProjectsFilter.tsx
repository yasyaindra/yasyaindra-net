import { useMemo, useState } from 'react';
import { ArrowUpRight, GitBranch } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { ProjectItem } from '@/data/site';

interface ProjectsFilterProps {
  projects: ProjectItem[];
}

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Open Source',
  'Developer Tools',
  'Web Apps',
];

export function ProjectsFilter({ projects }: ProjectsFilterProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <Button
              key={category}
              type="button"
              size="sm"
              variant={isActive ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className="h-7 rounded-full px-3 text-xs font-normal"
            >
              {category}
            </Button>
          );
        })}
      </div>

      <div className="grid gap-4">
        {filtered.map((project) => (
          <Card
            key={project.slug}
            className="group transition-colors hover:border-zinc-400/70 dark:hover:border-zinc-600/80"
          >
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <CardTitle className="text-base">{project.title}</CardTitle>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {project.highlight && (
                    <Badge variant="secondary" className="font-mono text-[11px] font-normal">
                      {project.highlight}
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-[11px] font-normal">
                    {project.category}
                  </Badge>
                </div>
              </div>
              <CardDescription className="pt-1">
                {project.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-0">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3 text-xs">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>Source</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-medium text-foreground underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-foreground dark:decoration-zinc-700"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
