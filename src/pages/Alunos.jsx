import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './Alunos.css'

function Alunos() {
    const navegar = useNavigate()
    const [alunos, setAlunos] = useState([])

    useEffect(() => {
        async function buscarAlunos() {
            const { data, error } = await supabase
                .from('alunos')
                .select('*')

            if (error) {
                alert('Erro ao carregar alunos: ' + error.message)
            } else {
                setAlunos(data)
            }
        }

        buscarAlunos()
    }, [])

    function NovoAlunoPage() {
        navegar('/NovoAluno')
    }

    function EditarAlunoPage(id) {
        navegar(`/EditarAluno/${id}`)
    }

    async function ExcluirAluno(id) {
        const confirmar = window.confirm('Deseja mesmo excluir o aluno?')

        if (!confirmar) {
            return
        }

        const { error } = await supabase
            .from('alunos')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir aluno: ' + error.message)
        } else {
            alert('Aluno excluído com sucesso!')
            setAlunos(alunos.filter(aluno => aluno.id !== id))
        }
    }

    return (
        <div className="pagina-alunos">
            <div className="cabecalho-alunos">
                <h1>Alunos cadastrados</h1>

                <button className="botao-novo-aluno" onClick={NovoAlunoPage}>
                    Novo aluno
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
                    {alunos.map((aluno) => (
                        <tr key={aluno.id}>
                            <td>{aluno.nome}</td>
                            <td>{aluno.email}</td>
                            <td>
                                <button
                                    className="botao-acao"
                                    onClick={() => EditarAlunoPage(aluno.id)}
                                >
                                    Editar
                                </button>

                                <button
                                    className="botao-acao botao-excluir"
                                    onClick={() => ExcluirAluno(aluno.id)}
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

export default Alunos