"use client";

import { use, useActionState, useState } from "react";
import { FormInputText } from "./FormInputText";

export default function FormRegister({ action }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errorMessage, formAction, isPending] = useActionState(action, "");
  console.log("errorMessage :>> ", errorMessage);

  return (
    <>
      {!isPending && errorMessage && (
        <div
          className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg shadow-md"
          role="alert"
        >
          {errorMessage}
        </div>
      )}
      <form className="grid gap-y-6" action={formAction}>
        <FormInputText
          label="Nome Completo"
          id="username"
          value={username}
          setValue={setUsername}
        />

        <FormInputText
          label="E-mail"
          id="email"
          value={email}
          setValue={setEmail}
        />

        <fieldset className="grid">
          <label className="text-[#7b7c7b]" htmlFor="password">
            Senha
          </label>
          <div className="relative flex items-center">
            <input
              className="w-full pl-2 pr-16 py-1 text-[#7b7c7b] border border-[#e8e9e9] focus-[#b1b2b2] hover=[#b1b2b2] outline-none rounded-lg shadow-md"
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="ml-2 text-sm text-[#7b7c7b] underline cursor-pointer absolute right-2"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>
        </fieldset>
        <button className="py-2 bg-[#141516] text-white rounded-lg shadow-md cursor-pointer">
          Cadastrar
        </button>
      </form>
    </>
  );
}
