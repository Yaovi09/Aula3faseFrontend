
import { useEffect, useState } from "react"
import { useParams } from "react-router"

const PostDetail = ()=>{
    const {id} = useParams()
    const [post , setPost] = useState("")

    // Desinstruturação
    //  => const {nome, idade, cpf} = user
    // => console.log(nome)

    useEffect(()=>{
        fetch(`http://localhost:3000/posts/${id}`)
        .then(response => response.json())
        .then(Data => setPost(Data))
        // Explicação 1
        // Fecth Vai pegar os dados quem esta dentro de localhost : 3000 na rota Posts usando id de dado
        // Depois criamos variaveis Response quem vai pegar esse dados quem esta  dentro de localhost em formade de json()
        // Depois Criamos outro variaveis Data quem vai pegar os dados quem esta dentro de de localhost
        //  em formado de json()  em transforma ela em dado real .
        // Explicação: Em cada ataulização de id  ele roda a Explição 1
    }, [id]) 
    return(
        <div className="p-4">
            <h1 className="text-xl font-bold">
                {post.title}
                
            </h1>
            <p>{post.views}</p>
            <p>{post.description}</p>
        </div>
    )
}
export default PostDetail;