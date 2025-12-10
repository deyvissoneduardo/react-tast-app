"use client";

import { useState } from "react";

export default function FormRegister({action}: {action: (data: FormData) => Promise<void>}) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="grid gap-y-6" action={action}>
      <fieldset className="grid">
        <label className="text-[#7b7c7b]" htmlFor="username">
          Nome Completo
        </label>
        <input
          className="px-2 py-1 text-[#7b7c7b] border border-[#e8e9e9] focus-[#b1b2b2] hover=[#b1b2b2] outline-none rounded-lg shadow-md"
          type="text"
          name="username"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </fieldset>
      <fieldset className="grid">
        <label className="text-[#7b7c7b]" htmlFor="email">
          E-mail
        </label>
        <input
          className="px-2 py-1 text-[#7b7c7b] border border-[#e8e9e9] focus-[#b1b2b2] hover=[#b1b2b2] outline-none rounded-lg shadow-md"
          type="text"
          name="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </fieldset>
      <fieldset className="grid">
        <label className="text-[#7b7c7b]" htmlFor="password">
          Senha
        </label>
        <div className='relative flex items-center'>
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
  );
}
