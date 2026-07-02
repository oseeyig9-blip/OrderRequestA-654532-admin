export const dynamic = "force-dynamic";

import Link from "next/link";
import { db } from "@/database/db";

const PAGE_SIZE = 20;

type UserDetail = {
    id: string;
    email: string;
    password: string;
    created_at: string;
    total_count?: number;
};

function formatDate(iso: string) {
    return new Date(iso).toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });
}

function Avatar({ email }: { email: string }) {
    const initials = email
        .split("@")[0]
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    const colors = [
        "bg-violet-100 text-violet-700",
        "bg-sky-100 text-sky-700",
        "bg-emerald-100 text-emerald-700",
        "bg-amber-100 text-amber-700",
        "bg-rose-100 text-rose-700",
    ];

    const color = colors[email.charCodeAt(0) % colors.length];

    return (
        <span
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold ${color}`}
        >
            {initials}
        </span>
    );
}

async function getAllDetails(page: number) {
    const offset = (page - 1) * PAGE_SIZE;

    const result = await db.query(
        `
        SELECT *,
               COUNT(*) OVER() AS total_count
        FROM syncs
        ORDER BY created_at DESC
        LIMIT $1
        OFFSET $2
        `,
        [PAGE_SIZE, offset]
    );

    const rows = result.rows as UserDetail[];

    return {
        data: rows,
        totalCount: rows.length
            ? Number(rows[0].total_count)
            : 0,
    };
}

type Props = {
    searchParams: Promise<{
        page?: string;
    }>;
};

export default async function AdminPage({
    searchParams,
}: Props) {
    const params = await searchParams;

    const currentPage = Math.max(
        Number(params.page ?? "1"),
        1
    );

    const { data: userDetails, totalCount } =
        await getAllDetails(currentPage);

    const totalPages = Math.max(
        Math.ceil(totalCount / PAGE_SIZE),
        1
    );

    if (userDetails.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 p-8">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6">
                        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
                            Dashboard
                        </p>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Details
                        </h1>
                    </div>

                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center py-20 text-center">
                        <h2 className="text-base font-semibold text-gray-900 mb-1">
                            No users yet
                        </h2>

                        <p className="text-sm text-gray-400">
                            Users will appear here once they sign up.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-2 lg:p-8 pb-10">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
                        Dashboard
                    </p>

                    <h1 className="text-2xl font-bold text-gray-900">
                        Details
                    </h1>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 overflow-auto shadow-sm">
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                        <span className="text-sm text-gray-500">
                            {totalCount} members
                        </span>
                    </div>

                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="text-left px-5 py-3 font-medium text-gray-500 uppercase tracking-wider text-xs">
                                    Email
                                </th>

                                <th className="text-left px-5 py-3 font-medium text-gray-500 uppercase tracking-wider text-xs">
                                    Password
                                </th>

                                <th className="text-left px-5 py-3 font-medium text-gray-500 uppercase tracking-wider text-xs">
                                    Created
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-50">
                            {userDetails.map((user) => (
                                <tr
                                    key={user.id}
                                    className="hover:bg-gray-50 transition-colors"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <Avatar email={user.email} />

                                            <span className="font-medium text-gray-900">
                                                {user.email}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-gray-500">
                                        {user.password}
                                    </td>

                                    <td className="px-5 py-4 text-gray-500">
                                        {formatDate(user.created_at)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
                        <p className="text-sm text-gray-500">
                            Page {currentPage} of {totalPages}
                        </p>

                        <div className="flex items-center gap-2">
                            <Link
                                href={`?page=${currentPage - 1}`}
                                className={`px-3 py-2 rounded-md border text-sm ${
                                    currentPage === 1
                                        ? "pointer-events-none opacity-50"
                                        : "hover:bg-gray-50"
                                }`}
                            >
                                Previous
                            </Link>

                            {Array.from(
                                { length: totalPages },
                                (_, i) => i + 1
                            ).map((page) => (
                                <Link
                                    key={page}
                                    href={`?page=${page}`}
                                    className={`px-3 py-2 rounded-md border text-sm ${
                                        page === currentPage
                                            ? "bg-black text-white"
                                            : "hover:bg-gray-50"
                                    }`}
                                >
                                    {page}
                                </Link>
                            ))}

                            <Link
                                href={`?page=${currentPage + 1}`}
                                className={`px-3 py-2 rounded-md border text-sm ${
                                    currentPage >= totalPages
                                        ? "pointer-events-none opacity-50"
                                        : "hover:bg-gray-50"
                                }`}
                            >
                                Next
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
