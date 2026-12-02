import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './EditarProfessores.css'

function EditarProfessores() {
    const { id } = useParams()
    const navegar = useNavigate()
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')

    useEffect(() => {
        async function buscarProfessor() {
            const { data, error } = await supabase
                .from('professores')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao consultar professor: ' + error.message)
            } else {
                setNome(data.nome)
                setEmail(data.email)
            }
        }

        buscarProfessor()
    }, [id])

    async function atualizarProfessor(e) {
        e.preventDefault()

        if (nome === '' || email === '') {
            alert('Preencha todos os campos!')
            return
        }

        const { error } = await supabase
            .from('professores')
            .update({
                nome: nome,
                email: email
            })
            .eq('id', id)

        if (error) {
            alert('Erro ao atualizar professor: ' + error.message)
        } else {
            alert('Professor atualizado com sucesso!')
            navegar('/professores')
        }
    }

    function Voltar() {
        navegar('/professores')
    }

    return (
        <PaginaLayout>
            <div className="pagina-editar-aluno">
                <h1>Editar professor</h1>

                <form onSubmit={atualizarProfessor}>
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
                        Salvar alterações
                    </button>

                    <button type="button" onClick={Voltar} style={{ marginLeft: '10px' }}>
                        Voltar
                    </button>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default EditarProfessores