import {useParams} from 'react-router-dom'
import {useState, useEffect} from 'react'
import Loading from '../layout/Loading'
import Container from '../layout/Container'
import styles from './Project.module.css'

function Project() {
    const {id} = useParams();
    const [project, setProject] = useState({});
    const [showProjectForm, setShowProjectForm] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetch(`http://localhost:5000/projects/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
            })
            .then((resp) => resp.json())
            .then((data) => {
                setProject(data);
            })
            .catch((err) => {
                console.error("Erro ao buscar projeto:", err);
            });
        }, 2000);

        return () => clearTimeout(timeout);
    }, [id]);

    function toggleProjectform() {
        setShowProjectForm(!showProjectForm);
    }

    return (
        <>
            {project.name ? 
                <div className={styles.project_details}>
                    <Container customClass="column">
                        <div className={styles.details_container}>
                            <h1>Projeto: {project.name}</h1>
                            <button className={styles.btn} onClick={toggleProjectform}>
                                {!showProjectForm ? 'Editar projeto' : 'Fechar'}
                            </button>
                            {!showProjectForm ? (
                                <div className={styles.project_info}>
                                    <p><span>Categoria: {project.category?.name}</span></p>
                                    <p><span>Total de orçamento: R$ {project.budget}</span></p>
                                    <p><span>Total utilizado: R$ {project.cost}</span></p>
                                </div>
                            ) : (
                                <div className={styles.project_info}>
                                    <p>Project Form</p>
                                </div>
                            )}
                        </div>
                    </Container>
                </div>
            : <Loading />
            }
        </>
    )
}

export default Project