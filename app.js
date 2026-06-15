import { exibirEstoque, addCarrinho, calcularTotalBruto, validarCupom, formatarMoeda } from "./biblioteca.js";

let estoqueProdutos = [
["Notebook", 3500.00, 3], // [Nome, Preço, Quantidade em Estoque]
["Mouse Gamer", 120.00, 10],
["Teclado Mecânico", 250.50, 5],
["Monitor UltraWide", 1500.00, 2]
];

let carrinhoCompras = []; // Estrutura futura esperada: [ ["Nome", "Preço", "Qtd Comprada"],... ]

let menu = "";
do{
    menu = prompt("[1] Ver Catálogo e Estoque\n[2] Adicionar ao Carrinho\n[3] Visualizar Carrinho Atual\n[4] Finalizar Compra (Checkout)\n[5] Cancelar e Sair");
    switch(menu){
        case "1":
            exibirEstoque(estoqueProdutos, "Estoque");
            break
        case "2":
            addCarrinho(estoqueProdutos, carrinhoCompras);
            break
        case "3":
            exibirEstoque(carrinhoCompras, "Unidades"); // Igual ao 1., só recebe um argumento diferente
            break
        case "4":
            let valorFinal = calcularTotalBruto(carrinhoCompras);
            if(prompt("Finalizando compra...\nDeseja adicionar um cupom?\n[1] Sim\n[2] Não") == "1"){
                let desconto = validarCupom(valorFinal, prompt("Digite o código do cupom"))
                valorFinal = calcularTotalBruto(carrinhoCompras) - desconto;
            }
            alert(`
EXTRATO DO CLIENTE\n
=========================================\n
Subtotal Bruto: ${formatarMoeda(calcularTotalBruto(carrinhoCompras))}\n
-----------------------------------------\n
TOTAL FINAL A PAGAR: ${formatarMoeda(valorFinal)}\n
=========================================\n
Obrigado por comprar conosco!`)
            break
        case "5":
            break
        default:
            alert("Opção inválida, tente novamente.")
    }
}while(menu!="5")
