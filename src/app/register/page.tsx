import Link from "next/link";

import FormRegister from "../components/FormRegister";

export default function Register() {
  const handleRegister = async (data: FormData) => {
    "use server";
    const username = data.get("username");
    const email = data.get("email");
    const password = data.get("password");
    console.log({ username, email, password });
   const response = await fetch("http://localhost:4000/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password }),
    });
    const result = await response.json();
    console.log(result);
  };

  return (
    <div className="grid gap-y-4 min-w-100 px-10 bg-[#12111] py-12 rounded-3xl shadow-xl">
      <h1 className="text-4xl">Cadastro</h1>

      <FormRegister action={handleRegister} />

      <Link className="text-center underline" href="/login">
        Ja tenho cadastro
      </Link>
    </div>
  );
}
