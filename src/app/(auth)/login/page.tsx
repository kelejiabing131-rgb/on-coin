"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // MVP: skip actual auth, go to home
    router.push("/home");
  };

  return (
    <div className="animate-fade-in">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20">
          <Sparkles className="h-7 w-7 text-white" />
        </div>
        <h1 className="text-2xl font-bold">欢迎回来</h1>
        <p className="mt-1 text-sm text-muted-foreground">登录你的 OnCoin 账户</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="邮箱地址"
              className="h-12 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] pl-10 pr-4 text-sm placeholder:text-muted-foreground/50 focus:border-primary/30 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="密码"
              className="h-12 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] pl-10 pr-4 text-sm placeholder:text-muted-foreground/50 focus:border-primary/30 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
        >
          登录
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-6 space-y-3">
        <div className="relative flex items-center gap-3">
          <div className="h-px flex-1 bg-white/[0.06]" />
          <span className="text-xs text-muted-foreground/50">或</span>
          <div className="h-px flex-1 bg-white/[0.06]" />
        </div>

        <button
          onClick={() => router.push("/home")}
          className="flex h-12 w-full items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          连接钱包
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        还没有账户？{" "}
        <Link href="/register" className="text-primary transition-colors hover:underline">
          注册
        </Link>
      </p>
    </div>
  );
}
