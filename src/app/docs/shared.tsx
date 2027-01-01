import { Text } from "@/registry/typecn/text";
import { CopyButton } from "@/components/copy-button";
export function Intro({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <header className="space-y-4">
      <Text as="h1" variant="title-1-lg">
        {title}
      </Text>
      <Text
        as="p"
        variant="body-lg"
        className="max-w-[60ch] text-muted-foreground"
      >
        {children}
      </Text>
    </header>
  );
}
export function Code({ value }: { value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-sunken p-3">
      <pre className="min-w-0 grow whitespace-pre-wrap px-2 text-sm [overflow-wrap:anywhere]">
        <code>{value}</code>
      </pre>
      <CopyButton value={value} label="Copy code" />
    </div>
  );
}
