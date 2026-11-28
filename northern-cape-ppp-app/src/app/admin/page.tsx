import { asc, desc } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { businesses, opportunities, projects, submissions, users } from "@/db/schema";
import {
  deleteBusiness,
  deleteOpportunity,
  deleteProject,
  logoutAction,
  requireAdmin,
  toggleOpportunityActive,
  toggleProjectActive,
  updateBusiness,
} from "./admin-actions";
import { SubmissionsSection, UsersSection } from "./admin-sections";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await requireAdmin();

  const [rows, userRows, businessRows, projectRows, opportunityRows] = await Promise.all([
    db.select().from(submissions).orderBy(desc(submissions.createdAt)),
    db.select().from(users).orderBy(desc(users.createdAt)),
    db.select().from(businesses).orderBy(asc(businesses.name)),
    db.select().from(projects).orderBy(asc(projects.title)),
    db.select().from(opportunities).orderBy(asc(opportunities.title)),
  ]);

  return (
    <div className="admin-compact min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 px-6 py-6 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-2xl font-extrabold">Noord-Kaap PPP Admin</h1>
          <nav className="flex gap-3">
            <Link href="/" className="rounded bg-white/10 px-4 py-2 text-sm">Portaal</Link>
            <form action={logoutAction}>
              <button type="submit" className="rounded bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950">Teken uit</button>
            </form>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <SubmissionsSection rows={rows} />
        <UsersSection userRows={userRows} currentId={session.id} />

        <section className="space-y-3">
          <h2 className="text-xl font-bold">3. Verskaffers ({businessRows.length})</h2>
          {businessRows.map((b) => (
            <article key={b.id} className="flex items-center justify-between rounded-xl border bg-white p-4">
              <p className="font-bold">{b.name} — {b.status}</p>
              <div className="flex gap-2">
                <form action={updateBusiness} className="flex gap-2">
                  <input type="hidden" name="id" value={b.id} />
                  <select name="status" defaultValue={b.status} className="rounded border px-2 py-1 text-xs">
                    <option value="geverifieer">Aktief</option>
                    <option value="onaktief">Onaktief</option>
                    <select name="status" defaultValue={b.status} className="rounded border px-2 py-1 text-xs">
                    <option value="geverifieer">Aktief / Geverifieer</option>
                    <option value="wag_verifikasie">Wag op Verifiëring</option>
                    <option value="onaktief">Onaktief</option>
                  </select>

                  </select>
                  <button type="submit" className="rounded bg-emerald-700 px-3 py-1 text-xs font-bold text-white">Stoor</button>
                </form>
                <form action={deleteBusiness}>
                  <input type="hidden" name="id" value={b.id} />
                  <button type="submit" className="rounded bg-red-600 px-3 py-1 text-xs font-bold text-white">Delete</button>
                </form>
              </div>
            </article>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">4. Projekte ({projectRows.length})</h2>
          {projectRows.map((p) => (
            <article key={p.id} className="flex items-center justify-between rounded-xl border bg-white p-4">
              <p className="font-bold">{p.title} — {p.active ? "Aktief" : "Onaktief"}</p>
              <div className="flex gap-2">
                <form action={toggleProjectActive} className="flex gap-2">
                  <input type="hidden" name="id" value={p.id} />
                  <select name="active" defaultValue={String(p.active)} className="rounded border px-2 py-1 text-xs">
                    <option value="true">Aktief</option>
                    <option value="false">Onaktief</option>
                  </select>
                  <button type="submit" className="rounded bg-emerald-700 px-3 py-1 text-xs font-bold text-white">Stoor</button>
                </form>
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={p.id} />
                  <button type="submit" className="rounded bg-red-600 px-3 py-1 text-xs font-bold text-white">Delete</button>
                </form>
              </div>
            </article>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">5. Vakatures ({opportunityRows.length})</h2>
          {opportunityRows.map((o) => (
            <article key={o.id} className="flex items-center justify-between rounded-xl border bg-white p-4">
              <p className="font-bold">{o.title} — {o.active ? "Aktief" : "Onaktief"}</p>
              <div className="flex gap-2">
                <form action={toggleOpportunityActive} className="flex gap-2">
                  <input type="hidden" name="id" value={o.id} />
                  <select name="active" defaultValue={String(o.active)} className="rounded border px-2 py-1 text-xs">
                    <option value="true">Aktief</option>
                    <option value="false">Onaktief</option>
                  </select>
                  <button type="submit" className="rounded bg-emerald-700 px-3 py-1 text-xs font-bold text-white">Stoor</button>
                </form>
                <form action={deleteOpportunity}>
                  <input type="hidden" name="id" value={o.id} />
                  <button type="submit" className="rounded bg-red-600 px-3 py-1 text-xs font-bold text-white">Delete</button>
                </form>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
