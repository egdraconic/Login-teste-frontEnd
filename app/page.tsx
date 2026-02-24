import Image from "next/image";

export default function Home() {
  return (

    <div className="w-screen flex h-screen justify-center items-center">
       <main className="flex flex-col justify-center items-center bg-[#D9D9D9] w-160 h-133 rounded-md">
          <div className="w-120 h-52 fle flex-col justify-around items-center flex">

              <label htmlFor="email" className="ml-12 self-start text-black ">Digite o email</label>
              <input type="email" id="email" name="email" className="campoVerificacao"/>

              <label htmlFor="senha" className="ml-12 mt-4 self-start text-black">Digite a senha</label>
              <input type="password" id="senha" name="senha"  className="campoVerificacao"/>
          </div>



          
       </main>
    </div>

  );
}
