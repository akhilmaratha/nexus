"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PageTransition from "@/components/PageTransition";
import { LoadingPage } from "@/components/LoadingStates";
import QuizInterface from "@/components/QuizInterface";

export default function QuizPage() {
  const { slug, quizId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (res.ok) {
          setUser(data.user);
        }
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar user={null} />
        <div className="mx-auto flex max-w-7xl">
          <Sidebar isAdmin={false} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <LoadingPage message="Loading quiz..." fullHeight={false} />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={user} />
      <div className="mx-auto flex max-w-7xl">
        <Sidebar isAdmin={Boolean(user?.isAdmin)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <PageTransition>
            <div className="mx-auto max-w-2xl">
              <QuizInterface quizId={quizId} courseSlug={slug} />
            </div>
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
