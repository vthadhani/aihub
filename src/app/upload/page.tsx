import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { UploadForm } from "./UploadForm";

export default async function UploadPage({
  searchParams,
}: {
  searchParams: { remixFrom?: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/login?callbackUrl=/upload");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-1">Share your creation</h1>
        <p className="text-muted-foreground mb-8">Post AI art, prompts, apps, or workflows</p>
        <UploadForm remixFromId={searchParams.remixFrom} />
      </main>
    </div>
  );
}
