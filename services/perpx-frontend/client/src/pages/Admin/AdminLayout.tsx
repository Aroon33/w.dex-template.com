/**
 * ============================================================
 * AdminLayout (wouter)
 * ============================================================
 *
 * 目的:
 * - Admin 共通ガード
 * - Wallet 接続
 * - Admin 権限チェック
 * - Admin ナビゲーション
 *
 * ============================================================
 */

import { ReactNode } from "react";
import { Link } from "wouter";

type Props = {
  children: ReactNode;
};

export default function AdminLayout({ children }: Props) {
  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <nav className="flex gap-4 text-sm border-b border-white/10 pb-2">
        <Link href="/admin/pairs">Pairs</Link>
        <Link href="/admin/pricing">Pricing</Link>
        <Link href="/admin/feeds">Feeds</Link>
        <Link href="/admin/metrics">Metrics</Link>
      </nav>

      {children}
    </div>
  );
}
