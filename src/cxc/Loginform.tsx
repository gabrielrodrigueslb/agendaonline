"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import Input from "./teste/Input";

interface LoginPayload {
  email: string;
  password: string;
}

// MOCK API
async function mockLoginApi(data: LoginPayload) {
  return new Promise<{ token: string; user: { email: string } }>((resolve, reject) => {
    setTimeout(() => {
      if (data.email === "admin@email.com" && data.password === "123456") {
        resolve({ token: "fake-jwt-token", user: { email: data.email } });
      } else {
        reject(new Error("Email ou senha inválidos"));
      }
    }, 900);
  });
}

function Field({
  label,
  htmlFor,
  icon,
  rightSlot,
  children,
}: {
  label: string;
  htmlFor: string;
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </span>
        )}

        {/* input */}
        <div className={icon ? "pl-10" : ""}>
          {children}
        </div>

        {rightSlot && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            {rightSlot}
          </div>
        )}
      </div>
    </div>
  );
}

function Alert({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-500">
      {children}
    </div>
  );
}

export default function Loginform() {
  const router = useRouter();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPass, setShowPass] = React.useState(false);

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handlePostForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await mockLoginApi({ email, password });
      console.log("Login sucesso:", res);

      // Futuro: token em cookie httpOnly (recomendado)
      // localStorage.setItem("token", res.token);

      router.push("/main/agenda");
    } catch (err: any) {
      setError(err?.message ?? "Falha ao entrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-background">
      {/* background sutil estilo shadcn */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(121,36,240,0.16),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(121,36,240,0.10),transparent_40%)]" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4">
        <div className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-border/60 bg-background/70 shadow-sm backdrop-blur md:grid-cols-2">
          
          {/* Branding (lado esquerdo) */}
          <div className="hidden flex-col justify-between gap-8 bg-muted/40 p-8 md:flex">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10">
                <span className="text-primary font-bold">AF</span>
              </div>
              <div>
                <p className="font-semibold leading-none">Agenda Fácil</p>
                <p className="text-sm text-muted-foreground">Agendamentos simples e rápidos</p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-bold tracking-tight">
                Faça login para continuar.
              </h2>
              <p className="text-sm text-muted-foreground">
                Interface limpa, moderna e consistente — sem depender de libs de UI.
              </p>

              <div className="mt-6 rounded-xl border border-border/60 bg-background/60 p-4">
                <p className="text-sm font-medium">Login de teste</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Email: <span className="font-medium text-foreground">admin@email.com</span>
                  <br />
                  Senha: <span className="font-medium text-foreground">123456</span>
                </p>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Agenda Fácil
            </p>
          </div>

          {/* Form (lado direito) */}
          <div className="p-6 md:p-8">
            <div className="mx-auto w-full max-w-sm">
              {/* topo mobile */}
              <div className="mb-6 flex items-center gap-3 md:hidden">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10">
                  <span className="text-primary font-bold">AF</span>
                </div>
                <div>
                  <p className="font-semibold leading-none">Agenda Fácil</p>
                  <p className="text-sm text-muted-foreground">Acesse sua conta</p>
                </div>
              </div>

              <h1 className="text-xl font-bold">Bem-vindo de volta</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Entre com seu email e senha para acessar o painel.
              </p>

              <form onSubmit={handlePostForm} className="mt-6 space-y-4">
                <Field
                  label="Email"
                  htmlFor="email"
                  icon={<Mail className="h-4 w-4" />}
                >
                  <Input
                    id="email"
                    type="email"
                    placeholder="exemplo@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10"
                  />
                </Field>

                <Field
                  label="Senha"
                  htmlFor="password"
                  icon={<Lock className="h-4 w-4" />}
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted transition"
                      aria-label={showPass ? "Ocultar senha" : "Mostrar senha"}
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  }
                >
                  <Input
                    id="password"
                    type={showPass ? "text" : "password"}
                    placeholder="Sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-12"
                  />
                </Field>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-border/60 accent-primary"
                    />
                    Lembrar de mim
                  </label>

                  <button
                    type="button"
                    className="text-sm font-medium text-primary hover:underline"
                    onClick={() => alert("Depois você liga isso com sua rota de recuperação")}
                  >
                    Esqueci minha senha
                  </button>
                </div>

                {error && <Alert>{error}</Alert>}

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    inline-flex w-full items-center justify-center gap-2
                    rounded-xl bg-primary px-4 py-2.5 text-white font-medium
                    hover:bg-primary/90 transition
                    disabled:opacity-60 disabled:cursor-not-allowed
                  "
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {loading ? "Entrando..." : "Entrar"}
                </button>

                <p className="text-center text-sm text-muted-foreground">
                  Não tem conta?{" "}
                  <button
                    type="button"
                    className="font-medium text-primary hover:underline"
                    onClick={() => router.push("/register")}
                  >
                    Criar agora
                  </button>
                </p>
              </form>

              <p className="mt-6 text-center text-xs text-muted-foreground">
                Ao entrar, você concorda com nossos{" "}
                <span className="underline underline-offset-4">termos</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
