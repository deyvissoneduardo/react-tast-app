import Link from "next/link";

import FormRegister from "../components/FormRegister";

export default function Register() {
  return (
    <div className="grid gap-y-4 min-w-100 px-10 bg-[#12111] py-12 rounded-3xl shadow-xl">
      <h1 className="text-4xl">Cadastro</h1>

      <FormRegister />

      <Link className="text-center underline" href="/login">
        Ja tenho cadastro
      </Link>
    </div>
  );
}
