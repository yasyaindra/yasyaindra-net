import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

export interface BlogPostSummary {
  slug: string;
  title: string;
  description: string;
  formattedDate: string;
  isoDate: string;
  readingTime: string;
  tags: string[];
}

interface BlogSearchProps {
  posts: BlogPostSummary[];
}

export function BlogSearch({ posts }: BlogSearchProps) {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet).sort();
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = !activeTag || post.tags.includes(activeTag);
      if (!matchesTag) return false;
      if (!normalized) return true;
      return (
        post.title.toLowerCase().includes(normalized) ||
        post.description.toLowerCase().includes(normalized) ||
        post.tags.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [posts, query, activeTag]);

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by title, topic, or tag..."
            aria-label="Search blog posts"
            className="pl-9 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTag(null)}
              className="cursor-pointer"
            >
              <Badge
                variant={activeTag === null ? 'default' : 'outline'}
                className="font-normal"
              >
                All ({posts.length})
              </Badge>
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className="cursor-pointer"
              >
                <Badge
                  variant={activeTag === tag ? 'default' : 'outline'}
                  className="font-normal"
                >
                  {tag}
                </Badge>
              </button>
            ))}
          </div>
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border px-4 py-10 text-center">
          <p className="text-sm text-muted-foreground">
            No posts match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveTag(null);
            }}
            className="mt-2 text-xs font-medium underline underline-offset-4 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {filteredPosts.map((post) => (
            <li key={post.slug} className="py-4 first:pt-0 last:pb-0">
              <a
                href={`/blog/${post.slug}`}
                className="group block space-y-1.5"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                  <h2 className="text-[15px] font-medium tracking-tight text-foreground transition-colors group-hover:text-muted-foreground">
                    {post.title}
                  </h2>
                  <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
                    <time dateTime={post.isoDate}>{post.formattedDate}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
