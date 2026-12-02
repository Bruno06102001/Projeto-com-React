import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './Alunos.css'

function Professores() {
    const navegar = useNavigate()
    const [professores, setProfessores] = useState([])

    useEffect(() => {
        async function buscarProfessores() {
            const { data, error } = await supabase
                .from('professores')
                .select('*')

            if (error) {
                alert('Erro ao carregar professores: ' + error.message)
            } else {
                setProfessores(data)
            }
        }

        buscarProfessores()
    }, [])

    function NovoProfessorPage() {
        navegar('/novoprofessor')
    }

    function EditarProfessorPage(id) {
        navegar(`/editorprofessores/${id}`)
    }

    async function ExcluirProfessor(id) {
        const confirmar = window.confirm('Deseja mesmo excluir o professor?')

        if (!confirmar) {
            return
        }

        const { error } = await supabase
            .from('professores')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir professor: ' + error.message)
        } else {
            alert('Professor excluído com sucesso!')
            setProfessores(professores.filter(professor => professor.id !== id))
        }
    }

    return (
        <div className="pagina-alunos">
            <div className="cabecalho-alunos">
                <h1>Professores cadastrados</h1>

                <button className="botao-novo-aluno" onClick={NovoProfessorPage}>
                    Novo professor
                </button>
            </div>

            <table className="tabela-alunos">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>E-mail</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>
                    {professores.map((professor) => (
                        <tr key={professor.id}>
                            <td>{professor.nome}</td>
                            <td>{professor.email}</td>
                            <td>
                                <button
                                    className="botao-acao"
                                    onClick={() => EditarProfessorPage(professor.id)}
                                >
                                    Editar
                                </button>

                                <button
                                    className="botao-acao botao-excluir"
                                    onClick={() => ExcluirProfessor(professor.id)}
                                >
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Professores