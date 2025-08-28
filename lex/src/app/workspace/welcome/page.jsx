"use client";
import { useSession } from "@supabase/auth-helpers-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function Spinner() {
  return (
    <div className="flex justify-center py-10">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );
}

export default function WelcomeWorkspacePage() {
  const session = useSession();
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if user is authenticated
    if (!session) {
      router.push("/signin");
      return;
    }

    // Check if this is a return visit
    const hasVisitedBefore = localStorage.getItem("hasVisitedWorkspace");
    setChecking(false);

    // If they've visited before, redirect them directly to the workspace
    if (hasVisitedBefore === "true") {
      router.push("/workspace/new");
    }
  }, [session, router]);

  const handleContinue = () => {
    // Set flag in localStorage to remember this user has visited the workspace
    localStorage.setItem("hasVisitedWorkspace", "true");
    router.push("/workspace/new");
  };

  if (checking) return <Spinner />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">
          Welcome to Your Workspace
        </h1>
        <p className="text-gray-600 mb-6">
          This is your personalized workspace where you can organize your projects and collaborate with AI agents.
        </p>
        <button
          onClick={handleContinue}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Continue to Workspace
        </button>
      </div>
    </div>
  );
}