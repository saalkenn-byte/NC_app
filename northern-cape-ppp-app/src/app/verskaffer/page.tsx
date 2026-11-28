import { and, desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { businesses, submissions } from "@/db/schema";
import {
  requireSupplier,
  updateExistingBusiness,
  updateSubmissionBusiness,
} from "./verskaffer-actions";

export const dynamic = "force-dynamic";

export default async function VerskafferPage() {
  const session = await requireSupplier();

  const [myBusinesses, mySubmissions] = await Promise.all([
    db.select().from(businesses).where(eq(businesses.contactEmail, session.email)),
    db
      .select()
      .from(submissions)
      .where(and(eq(submissions.email, session.email), eq(submissions.type, "besigheid")))
      .orderBy(desc(submissions.createdAt)),
  ]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 px-6 py-6 text-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">My Besigheidsprofiel</h1>
            <p className="text-sm text-slate-300">
              Wysig jou geregistreerde besigheid en stuur dit vir Admin-verifiëring
            </p>
          </div>
          <Link href="/" className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold">
            ← Terug na Portaal
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-4 py-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold">Geregistreerde Besighede ({myBusinesses.length})</h2>
          {myBusinesses.length === 0 && (
            <p className="rounded-xl border bg-white p-5 text-sm text-slate-600">
              Geen geverifieerde besigheid gekoppel aan <strong>{session.email}</strong> nie.
            </p>
          )}
          {myBusinesses.map((b) => (
            <form
              key={b.id}
              action={updateExistingBusiness}
              className="space-y-3 rounded-2xl border bg-white p-6 shadow-sm"
            >
              <input type="hidden" name="id" value={b.id} />
              <p className="text-xs font-bold uppercase text-emerald-800">Status: {b.status}</p>
              <label className="block text-xs font-bold uppercase">
                Besigheidsnaam
                <input name="name" defaultValue={b.name} required className="mt-1 w-full rounded border px-3 py-2" />
              </label>
              <label className="block text-xs font-bold uppercase">
                Kategorie
                <input name="category" defaultValue={b.category} required className="mt-1 w-full rounded border px-3 py-2" />
              </label>
              <label className="block text-xs font-bold uppercase">
                Ligging
                <input name="location" defaultValue={b.location} className="mt-1 w-full rounded border px-3 py-2" />
              </label>
              <label className="block text-xs font-bold uppercase">
                Dienste
                <input name="services" defaultValue={b.services} className="mt-1 w-full rounded border px-3 py-2" />
              </label>
              <label className="block text-xs font-bold uppercase">
                Kontakpersoon & Telefoon
                <input name="contactPerson" defaultValue={b.contactPerson} className="mt-1 w-full rounded border px-3 py-2" />
                <input name="phone" defaultValue={b.phone} placeholder="Telefoon" className="mt-2 w-full rounded border px-3 py-2" />
              </label>
              <label className="block text-xs font-bold uppercase">
                B-BBEE Vlak
                <input name="bbbeeLevel" defaultValue={b.bbbeeLevel} className="mt-1 w-full rounded border px-3 py-2" />
              </label>
              <label className="block text-xs font-bold uppercase">
                Beskrywing
                <textarea name="description" defaultValue={b.description} rows={3} className="mt-1 w-full rounded border px-3 py-2" />
              </label>
              <button type="submit" className="rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-bold text-white">
                Stoor & Stuur vir Verifiëring
              </button>
            </form>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">My Besigheidsindienings ({mySubmissions.length})</h2>
          {mySubmissions.map((s) => (
            <form
              key={s.id}
              action={updateSubmissionBusiness}
              className="space-y-3 rounded-2xl border bg-white p-6 shadow-sm"
            >
              <input type="hidden" name="id" value={s.id} />
              <p className="text-xs font-bold uppercase text-amber-800">Status: {s.status}</p>
              <label className="block text-xs font-bold uppercase">
                Besigheidsnaam
                <input name="organisation" defaultValue={s.organisation} required className="mt-1 w-full rounded border px-3 py-2" />
              </label>
              <label className="block text-xs font-bold uppercase">
                Kategorie & Telefoon
                <input name="category" defaultValue={s.category} className="mt-1 w-full rounded border px-3 py-2" />
                <input name="phone" defaultValue={s.phone} placeholder="Telefoon" className="mt-2 w-full rounded border px-3 py-2" />
              </label>
              <label className="block text-xs font-bold uppercase">
                Beskrywing / Dienste
                <textarea name="message" defaultValue={s.message} rows={3} className="mt-1 w-full rounded border px-3 py-2" />
              </label>
              <button type="submit" className="rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950">
                Dateer Op & Stuur vir Verifiëring
              </button>
            </form>
          ))}
        </section>
      </main>
    </div>
  );
}

