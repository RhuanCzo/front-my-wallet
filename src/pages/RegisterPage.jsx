import { useState } from "react"

export default function RegisterPage() {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [confirmaSenha, setConfirmaSenha] = useState("")
    return (
        <>
            <div className="w-full h-full fixed left-0 top-0 flex flex-col items-center justify-center" >
                <form>
                    <div className="min-w-dvh h-72 flex flex-col items-center justify-center gap-2">
                        <label className='text-3xl pb-3'>MyWallet</label>
                        <input value={nome} required type='text' placeholder='Nome' className='text-black w-xs h-12 bg-amber-50 rounded-xl p-3'></input>
                        <input value={email} required type='text' placeholder='E-mail' className='text-black w-xs h-12 bg-amber-50 rounded-xl p-3'></input>
                        <input value={senha} required type='text' placeholder='Senha' className=' text-black w-xs h-12 bg-amber-50 rounded-xl p-3' ></input>
                        <input value={confirmaSenha} required type='text' placeholder='Confirme a Senha' className=' text-black w-xs h-12 bg-amber-50 rounded-xl p-3' ></input>
                        <button className='w-xs h-12 rounded-xl bg-purple-600 mb-3'>Cadastrar</button>
                        <span>Primeira vez? Cadastre-se!</span>
                    </div>
                </form>
            </div>
        </>
    )
}