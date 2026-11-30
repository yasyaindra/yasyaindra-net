import { useState, type SyntheticEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface ContactFormProps {
  recipientEmail: string;
}

const TOPICS = ['Advisory', 'Collaboration', 'Speaking', 'Just saying hi'];

export function ContactForm({ recipientEmail }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill out your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    `[${topic}] Message from ${name || 'Website Visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  if (submitted) {
    return (
      <Card>
        <CardContent className="flex flex-col items-start gap-4 p-6">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
            <span className="text-sm font-medium">Message prepared</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Thanks, <span className="font-medium text-foreground">{name}</span>.
            Since this site ships as static HTML by default, you can send your
            draft directly via your email client or wire{' '}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
              ContactForm.tsx
            </code>{' '}
            to an API endpoint.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm">
              <a href={mailtoHref}>Open in Email App</a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
            >
              Write another message
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle>Send a note</CardTitle>
        <CardDescription>
          Prefer async? Leave a short note below and I will get back to you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label>Topic</Label>
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((item) => (
                <Button
                  key={item}
                  type="button"
                  size="sm"
                  variant={topic === item ? 'default' : 'outline'}
                  onClick={() => setTopic(item)}
                  className="h-7 rounded-full px-3 text-xs font-normal"
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="contact-name">Name</Label>
              <Input
                id="contact-name"
                name="name"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                placeholder="jane@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea
              id="contact-message"
              name="message"
              placeholder="Tell me a bit about what you're working on..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-xs text-destructive" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-muted-foreground">
              Usually replies within 1–2 business days.
            </span>
            <Button type="submit" size="sm">
              <Send className="h-3.5 w-3.5" />
              <span>Send message</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
