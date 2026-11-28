import {
  deleteBusiness,
  deleteOpportunity,
  deleteProject,
  deleteSubmission,
  deleteUser,
  toggleOpportunityActive,
  toggleProjectActive,
  updateBusiness,
  updateSubmission,
  updateUser,
} from "./admin-actions";

export function SubmissionsSection({ rows }: { rows: any[] }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold">1. Indienings & Plasings ({rows.length})</h2>
      {rows.map((item) => (
        <article key={item.id} className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="font-bold">[{item.type}] {item.fullName} — {item.status}</p>
          <p className="text-xs text-slate-600">{item.organisation} | {item.email} | {item.category}</p>
          <p className="my-2 rounded bg-slate-50 p-2 text-sm">{item.message}</p>
          <div className="flex gap-2">
            <form action={updateSubmission} className="flex gap-2">
              <input type="hidden" name="id" value={item.id} />
              <select name="status" defaultValue={item.status} className="rounded border px-2 py-1 text-xs">
                <option value="nuut">Nuut</option>
                <option value="hersien">Hersien</option>
                <option value="gekontak">Gekontak</option>
                <option value="goedgekeur">Goedgekeur</option>
              </select>
              <button type="submit" className="rounded bg-emerald-700 px-3 py-1 text-xs font-bold text-white">Stoor</button>
            </form>
            <form action={deleteSubmission}>
              <input type="hidden" name="id" value={item.id} />
              <button type="submit" className="rounded bg-red-600 px-3 py-1 text-xs font-bold text-white">Delete</button>
            </form>
          </div>
        </article>
      ))}
    </section>
  );
}

export function UsersSection({ userRows, currentId }: { userRows: any[]; currentId: number }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold">2. Gebruikers & Subscriptions ({userRows.length})</h2>
      {userRows.map((u) => (
        <article key={u.id} className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="font-bold">{u.fullName} ({u.email}) — {u.active ? "Aktief" : "Onaktief"}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <form action={updateUser} className="flex flex-wrap gap-2">
              <input type="hidden" name="id" value={u.id} />
              <select name="role" defaultValue={u.role} className="rounded border px-2 py-1 text-xs">
                <option value="gebruiker">Gebruiker</option>
                <option value="verskaffer">Verskaffer</option>
                <option value="admin">Admin</option>
              </select>
              <select name="subscriptionPlan" defaultValue={u.subscriptionPlan} className="rounded border px-2 py-1 text-xs">
                <option value="gratis">Gratis</option>
                <option value="standaard">Standaard</option>
                <option value="pro">Pro</option>
              </select>
              <select name="subscriptionStatus" defaultValue={u.subscriptionStatus} className="rounded border px-2 py-1 text-xs">
                <option value="aktief">Sub: Aktief</option>
                <option value="agterstallig">Sub: Agterstallig</option>
                <option value="gekanselleer">Sub: Gekanselleer</option>
              </select>
              <select name="active" defaultValue={String(u.active)} className="rounded border px-2 py-1 text-xs">
                <option value="true">Aktief</option>
                <option value="false">Onaktief</option>
              </select>
              <button type="submit" className="rounded bg-emerald-700 px-3 py-1 text-xs font-bold text-white">Stoor</button>
            </form>
            {u.id !== currentId && (
              <form action={deleteUser}>
                <input type="hidden" name="id" value={u.id} />
                <button type="submit" className="rounded bg-red-600 px-3 py-1 text-xs font-bold text-white">Delete</button>
              </form>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}

