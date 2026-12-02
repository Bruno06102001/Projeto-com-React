import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './EditarProfessores.css'

function NovoProfessor() {
    const navegar = useNavigate()
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')

    async function cadastrarProfessor(e) {
        e.preventDefault()

        if (nome === '' || email === '') {
            alert('Preencha todos os campos!')
            return
        }

        const { error } = await supabase
            .from('professores')
            .insert({
                nome: nome,
                email: email
            })

        if (error) {
            alert('Erro ao cadastrar professor: ' + error.message)
        } else {
            alert('Professor cadastrado com sucesso!')
            navegar('/professores')
        }
    }

    function Voltar() {
        navegar('/professores')
    }

    return (
        <PaginaLayout>
            <div className="pagina-editar-aluno">
                <h1>Novo professor</h1>

                <form onSubmit={cadastrarProfessor}>
                    <div className="campo-formulario">
                        <label>Nome completo</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>E-mail</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <button type="submit">
                        Cadastrar
                    </button>

                    <button type="button" onClick={Voltar} style={{ marginLeft: '10px' }}>
                        Voltar
                    </button>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default NovoProfessor