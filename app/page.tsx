import Image from "next/image";

export default function Home() {
  return (

    <div className="w-screen flex h-screen justify-center items-center">
       <main className="flex flex-col justify-center items-center gap-[30px] bg-[#D9D9D9] w-160 h-133 rounded-md">
          <div className="w-120 h-52 fle flex-col justify-around items-center flex">

              <label htmlFor="email" className="ml-12 self-start text-black ">Digite o email</label>
              <input type="email" id="email" name="email" className="campoVerificacao"/>

              <label htmlFor="senha" className="ml-12 mt-4 self-start text-black">Digite a senha</label>
              <input type="password" id="senha" name="senha"  className="campoVerificacao"/>
          </div>


          <div className="flex flex-col items-center gap-2">
            <button className=" w-60 h-10 bg-[#A29797] rounded-md text-[20px] cursor-pointer">Logar</button>
            <p className="text-black">Não tem conta? <a href="" className="text-[16px] cursor-pointer">criar conta</a> </p>
          </div>
          
       </main>
    </div>

  );
}
