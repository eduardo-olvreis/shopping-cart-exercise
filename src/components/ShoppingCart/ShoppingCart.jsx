import { useState } from "react"
import { FaShoppingCart } from "react-icons/fa"
import { MdOutlineRemoveCircleOutline, MdOutlineAddCircleOutline } from 'react-icons/md';

import styleContainer from "./Container.module.css"
import styleCarrinho from "./Carrinho.module.css"
import styleProdutos from "./Produtos.module.css"

export default function ShoppingCart({produtos}){
    
    const [adicionaCarrinho, setAdicionaCarrinho] = useState([])

    const handleAdicionaCarrinho = (produto) => {
        const search = adicionaCarrinho.find((item) => item.nome === produto.nome)
        if(search){
            setAdicionaCarrinho(adicionaCarrinho.map((item) => {
                if(item.nome === produto.nome){
                    return {...item, quantidade: item.quantidade + 1}
                } else{
                    return item
                }
            }))
        } else{
            setAdicionaCarrinho([...adicionaCarrinho, {...produto, quantidade: 1}])
        }
    }

    const handleRemoveCarrinho = (item) => {
        const novoCarrinho = adicionaCarrinho
            .map((p) => {
                if (p.nome === item.nome) {
                    return { ...p, quantidade: p.quantidade - 1 };
                } else {
                    return p;
                }
            })
            .filter((p) => p.quantidade > 0);

        setAdicionaCarrinho(novoCarrinho);
    };

    const totalCarrinho = adicionaCarrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0)

    return(
        <div className={styleContainer.container}>
            <div className={styleProdutos.produtos}>
                {produtos.map((produto,index) => (
                    <div key={index} className={styleProdutos.produto}>
                        <img src={produto.imagem}/>
                        <h3>{produto.nome}</h3>
                        <p>R${produto.preco}</p>
                        <button onClick={()=>handleAdicionaCarrinho(produto)}><FaShoppingCart size={18} /></button>
                    </div>
                ))}
            </div>
            <div className={styleCarrinho.carrinho}>
                <h2>Carrinho</h2>
                <ul>
                    {adicionaCarrinho.map((item, index) => (
                        <li key={index} className={styleCarrinho.itemCarrinho}>
                            <img src={item.imagem}/>
                            <div className={styleCarrinho.informacoesItem}>
                                <h4>{item.quantidade}x {item.nome}</h4>
                                <p>R${item.preco * item.quantidade}</p>
                            </div>
                            <div className={styleCarrinho.containerIcones}>
                                <button onClick={()=>handleAdicionaCarrinho(item)} className={styleCarrinho.adicionar}><MdOutlineAddCircleOutline /></button>
                                <button onClick={()=>handleRemoveCarrinho(item)} className={styleCarrinho.remover}><MdOutlineRemoveCircleOutline/></button>
                            </div>
                        </li>
                    ))}
                </ul>
                <div>
                    <h2>Total: R${totalCarrinho}</h2>
                </div>
            </div>
        </div>
    )
}