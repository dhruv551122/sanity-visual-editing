import VisualEditingClient from "@/components/sanity/visualEditingClient";
import { SanityLive } from "@/sanity/lib/live";
import { VisualEditing } from "next-sanity/visual-editing";
import { draftMode } from "next/headers";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDraftMode = await draftMode();
  return (
    <main>
      {children}
      <SanityLive />
      {isDraftMode.isEnabled && (
        // <VisualEditing/>
        <VisualEditingClient />
        )}
    </main>
  );
}
