"use client";

import { useActionState, useState } from "react";
import { loginAdmin, type AdminActionState } from "@/app/admin/actions";

const initialState: AdminActionState = {
  status: "idle",
  message: "",
};

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAdmin,
    initialState,
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      action={formAction}
      aria-labelledby="admin-login-title"
      className="admin-login-form"
    >
      <label htmlFor="admin-password">Senha administrativa</label>
      <div className="admin-password-field">
        <input
          autoComplete="current-password"
          id="admin-password"
          name="password"
          required
          type={showPassword ? "text" : "password"}
        />
        <button
          aria-pressed={showPassword}
          className="admin-password-toggle"
          onClick={() => setShowPassword((visible) => !visible)}
          type="button"
        >
          {showPassword ? "Ocultar" : "Mostrar"}
        </button>
      </div>
      <button className="button button-primary" disabled={pending}>
        {pending ? "Verificando..." : "Entrar"}
      </button>
      {state.message ? (
        <p
          aria-live="polite"
          className={`admin-form-message ${state.status}`}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
