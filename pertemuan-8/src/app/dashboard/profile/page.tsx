
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");

  if (!sessionCookie) redirect("/login");

  const userData = JSON.parse(sessionCookie.value);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border p-8">

        <h1 className="text-2xl font-bold text-slate-800 mb-6">
          Profil Mahasiswa
        </h1>

        <div className="space-y-4 text-sm text-slate-700">

          <p>
            <strong>Nama Lengkap:</strong>{" "}
            {userData.name || "-"}
          </p>

          <p>
            <strong>NIM:</strong>{" "}
            {userData.nim || "-"}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {userData.email}
          </p>

          <p>
            <strong>Hak Akses:</strong>{" "}
            {userData.role}
          </p>

        </div>

        <Link
          href="/dashboard"
          className="inline-block mt-8 bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Kembali ke Dashboard
        </Link>

      </div>
    </main>
  );
}
