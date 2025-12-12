import Link from "next/link";

import FormRegister from "../../components/FormRegister";
import { redirect } from 'next/navigation';

export default function Register() {
  const handleRegister = async (_: string, data: FormData) => {
    "use server";
    const username = data.get("username");
    const email = data.get("email");
    const password = data.get("password");
    if (!username || !email || !password) {
      return "Preencha todos os campos.";
    }

    if(!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email.toString())){
      return "E-mail inválido.";
    }
    
    if(password.toString().length < 6){
      return "A senha deve ter no mínimo 6 caracteres.";
    }

    try {
      const response = await fetch("http://localhost:8181/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });

      const result = await response.json();
      if (result.token) {
        // redirect('/tasks');
        return 'Cadastro realizado com sucesso.';
      }else{
        return result.message;
      }
    } catch (error) {
      console.error("Error during registration handleRegister:", error);
      return error || "Erro ao registrar usuário.";
    }

  };

  return (
    <div className="grid gap-y-4 min-w-100 px-10 bg-[#FFFAFA] py-12 rounded-3xl shadow-xl">
      <h1 className="text-4xl">Cadastro</h1>

      <FormRegister action={handleRegister} />

      <Link className="text-center underline" href="/login">
        Ja tenho cadastro
      </Link>
    </div>
  );
}
