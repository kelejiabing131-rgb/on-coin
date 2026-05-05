"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, Mail, Lock, User, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/onboarding");
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20">
          <Sparkles className="h-7 w-7 text-white" />
        </div>
        <h1 className="text-2xl font-bold">创建账户</h1>
        <p className="mt-1 text-sm text-muted-foreground">开始你的加密学习之旅</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="用户名"
            className="h-12 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] pl-10 pr-4 text-sm placeholder:text-muted-foreground/50 focus:border-primary/30 focus:outline-none"
          />
        </div>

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

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-primary/20"
        >
          创建账户
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        已有账户？{" "}
        <Link href="/login" className="text-primary transition-colors hover:underline">
          登录
        </Link>
      </p>
    </div>
  );
}
