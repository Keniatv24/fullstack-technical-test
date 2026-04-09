import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { useAuthStore } from '../../../store/auth.store';

export function LoginPage() {
  const { login, isAuthenticated, isLoading, error } = useAuthStore();

  const [form, setForm] = useState({
    email: 'kenia@test.com',
    password: '12345678',
  });

  if (isAuthenticated) {
    return <Navigate to="/products" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(form);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg shadow-slate-200/60">
        <div className="mb-6">
          <p className="text-sm font-medium text-slate-500">Technical Test</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Iniciar sesión
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Accede al panel de gestión de productos
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Correo"
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          />

          <Input
            label="Contraseña"
            type="password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          />

          {error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </div>
          ) : null}

          <Button type="submit" disabled={isLoading} className="mt-2">
            {isLoading ? 'Ingresando...' : 'Entrar'}
          </Button>
        </form>

        <div className="mt-6 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
          Usuario de prueba: <span className="font-medium">kenia@test.com</span>
        </div>
      </div>
    </div>
  );
}