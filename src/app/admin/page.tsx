
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const modules = [
  { title: "Barattoota", description: "Bulchiinsa barattootaa" },
  { title: "Barsiisota", description: "Bulchiinsa barsiisotaa" },
  { title: "Attendance", description: "Galmee argama guyyaa" },
  { title: "Kutaa Barnootaa", description: "Classes fi levels" },
  { title: "Qormaata fi Bu'aa", description: "Exam fi results" },
  { title: "Certificates", description: "Ragaa barnootaa" },
  { title: "Parents", description: "Galmee maatii" },
  { title: "Dormitory", description: "Bulchiinsa mana jireenyaa" },
  { title: "Library", description: "Kitaabota fi qabeenya" },
  { title: "Gallery", description: "Suuraa, video fi audio" },
  { title: "News", description: "Oduu fi beeksisa" },
  { title: "Website Content", description: "Qabiyyee website" },
];

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile, error } = await supabase
    .from("admin_profiles")
    .select("full_name, role, is_active")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !profile || !profile.is_active) {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  async function signOut() {
    "use server";

    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="border-b border-[#d4af37]/30 bg-[#111111]">
        <div className="container-width flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <p className="text-sm gold-text">AT-TAWBAA CENTER</p>
            <h1 className="mt-1 text-2xl font-bold">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#d4af37]/50 px-4 py-2 text-sm gold-text">
              {profile.role === "super_admin"
                ? "Super Admin"
                : "Admin"}
            </span>

            <form action={signOut}>
              <button
                type="submit"
                className="rounded-lg border border-red-500/50 px-4 py-2 text-sm text-red-300"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>

      <section className="container-width py-10">
        <h2 className="text-2xl font-bold">
          Baga nagaan dhuftan, {profile.full_name}
        </h2>

        <p className="mt-2 text-[#a9a39a]">
          Bulchiinsa At-Tawbaa Center.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <article
              key={module.title}
              className="rounded-xl border border-[#d4af37]/25 bg-[#151515] p-6"
            >
              <h3 className="text-lg font-bold gold-text">
                {module.title}
              </h3>
              <p className="mt-2 text-sm text-[#a9a39a]">
                {module.description}
              </p>
              <p className="mt-4 text-xs text-[#777777]">
                Qophii keessatti jira
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/" className="text-sm gold-text underline">
            Gara website jalqabaatti deebi'i
          </Link>
        </div>
      </section>
    </main>
  );
}
