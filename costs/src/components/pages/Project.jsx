import styles from './Project.module.css'
import {useParams} from 'react-router-dom'
import {useState, useEffect} from 'react'

function Project() {
    const {id} = useParams();
    console.log(id);
    const [project, setProject] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:5000/projects/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data);
        })
        .catch((err) => {
            console.error("Erro ao buscar projeto:", err);
        });
    }, [id]);

    return (
        <div>
            <h1>{project.name}</h1>
            <p><span>Nome:</span> {project.name}</p>
            <p><span>Orçamento:</span> R$ {project.budget}</p>
            <p><span>Categoria:</span> {project.category?.name}</p>
        </div>
    )
}

export default Project