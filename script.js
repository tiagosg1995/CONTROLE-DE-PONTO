let funcionarios = JSON.parse(localStorage.getItem("funcionarios")) || [];

let funcionarioEditando = null;

// ADICIONAR FUNCIONÁRIO
function adicionarFuncionario(){


    let nome = document.getElementById("nome").value;

    let mes = new Date().toLocaleString("pt-BR", {
    month: "long",
   });

    let valeTransporte = document.getElementById("valeTransporte").value;

    let horaExtra = document.getElementById("horaExtra").value || 0;

    let uniodonto = document.getElementById("uniodonto").value;

    let vale = document.getElementById("vale").value;

    let credito = document.getElementById("credito").value;



    let domingos = [];



    if(document.getElementById("d1").checked){
        domingos.push("D1");
    }

    if(document.getElementById("d2").checked){
        domingos.push("D2");
    }

    if(document.getElementById("d3").checked){
        domingos.push("D3");
    }

    if(document.getElementById("d4").checked){
        domingos.push("D4");
    }

    if(document.getElementById("d5").checked){
        domingos.push("D5");
    }



    if(nome === ""){

        alert("Digite o nome do funcionário");

        return;

    }



    let valorDomingo = calcularDomingo(domingos);

   
   let funcionario = {

    nome: nome,

    mes: mes,

    domingos: domingos,

    horaExtra: horaExtra,

    valeTransporte: valeTransporte,

    uniodonto: uniodonto,

    vale: vale,

    credito: credito,

    valorDomingo: valorDomingo

};
    if(funcionarioEditando !== null){


    funcionarios[funcionarioEditando] = funcionario;


    funcionarioEditando = null;


}else{


    funcionarios.push(funcionario);


}

    
    localStorage.setItem(
        "funcionarios",
        JSON.stringify(funcionarios)
    );



    mostrarFuncionarios();



    limparCampos();


}




// CALCULO DOS DOMINGOS

function calcularDomingo(domingos){


    let total = 0;



    domingos.forEach((domingo,index)=>{


        let numeroAtual = Number(
            domingo.replace("D","")
        );



        let anterior = domingos[index - 1]
            ? Number(domingos[index - 1].replace("D",""))
            : null;



        let proximo = domingos[index + 1]
            ? Number(domingos[index + 1].replace("D",""))
            : null;



        // domingo seguido
        if(
            numeroAtual + 1 === proximo ||
            numeroAtual - 1 === anterior
        ){

            total += 57.29;

        }

        else{

            total += 38.20;

        }



    });



    return total;


}




// MOSTRAR FUNCIONÁRIOS

function mostrarFuncionarios(){


    let lista = document.getElementById(
        "listaFuncionarios"
    );


    lista.innerHTML = "";

    
    funcionarios.forEach((funcionario,index)=>{


        let linha = document.createElement("div");


        linha.className = "linhaFuncionario";


linha.innerHTML = `
<div class="info">
    <span class="titulo">Nome</span>
    <span class="valor">${funcionario.nome}</span>
</div>

<div class="info">
    <span class="titulo">Mês</span>
    <span class="valor">${funcionario.mes}</span>
</div>

<div class="info">
    <span class="titulo">Domingos</span>
    <span class="valor">${funcionario.domingos.join(", ") || "-"}</span>
</div>

<div class="info">
    <span class="titulo">Vale Transporte</span>
    <span class="valor">${funcionario.valeTransporte}</span>
</div>

<div class="info">
    <span class="titulo">Uniodonto</span>
    <span class="valor">
        R$ ${Number(funcionario.uniodonto || 0).toFixed(2)}
    </span>
</div>

<div class="info">
    <span class="titulo">Vale</span>
    <span class="valor">
        R$ ${Number(funcionario.vale || 0).toFixed(2)}
    </span>
</div>

<div class="info">
    <span class="titulo">Crédito</span>
    <span class="valor">
        R$ ${Number(funcionario.credito || 0).toFixed(2)}
    </span>
</div>

<div class="info">
    <span class="titulo">Horas Extras</span>
    <span class="valor">${funcionario.horaExtra}</span>
</div>

<div class="info">
    <span class="titulo">Valor Domingos</span>
    <span class="valor">
        R$ ${Number(funcionario.valorDomingo || 0).toFixed(2)}
    </span>
</div>

<div class="botoes">

<button onclick="editarFuncionario(${index})">
    Alterar
</button>

<button onclick="removerFuncionario(${index})">
    Excluir
</button>

</div>
`;

lista.appendChild(linha);
    });



}




// EXCLUIR FUNCIONÁRIO

function removerFuncionario(index){


    funcionarios.splice(index,1);



    localStorage.setItem(
        "funcionarios",
        JSON.stringify(funcionarios)
    );



    mostrarFuncionarios();


}




// LIMPAR FORMULÁRIO
function limparCampos(){

    document.getElementById("nome").value="";

    document.getElementById("mes").value="";

    document.getElementById("valeTransporte").value = "Sim";

    document.getElementById("horaExtra").value="";

    document.getElementById("uniodonto").value="";

    document.getElementById("vale").value="";

    document.getElementById("credito").value="";


    document.querySelectorAll(".domingos input")
    .forEach(check=>{
        check.checked=false;
    });


    

}



// CARREGAR AO ABRIR A PÁGINA

mostrarFuncionarios();


function editarFuncionario(index){


    let funcionario = funcionarios[index];


    document.getElementById("nome").value = funcionario.nome;


    document.getElementById("mes").value = funcionario.mes;


    document.getElementById("valeTransporte").value = funcionario.valeTransporte;


    document.getElementById("uniodonto").value = funcionario.uniodonto;


    document.getElementById("vale").value = funcionario.vale;


    document.getElementById("credito").value = funcionario.credito;


    document.getElementById("horaExtra").value = funcionario.horaExtra;



    document.getElementById("d1").checked =
        funcionario.domingos.includes("D1");


    document.getElementById("d2").checked =
        funcionario.domingos.includes("D2");


    document.getElementById("d3").checked =
        funcionario.domingos.includes("D3");


    document.getElementById("d4").checked =
        funcionario.domingos.includes("D4");


    document.getElementById("d5").checked =
        funcionario.domingos.includes("D5");


    // guarda qual funcionário está sendo editado

    funcionarioEditando = index;


    window.scrollTo({
        top:0,
        behavior:"smooth"
    });


}
function colocarMesAtual(){

    let data = new Date();

    let mes = data.toLocaleString("pt-BR", {
        month: "long",
        year: "numeric"
    });

    document.getElementById("mes").value = mes;

}
function exportarPDF(){

    const { jsPDF } = window.jspdf;

    let pdf = new jsPDF(
        "l",
        "mm",
        "a4"
    );


    pdf.setFontSize(16);

    pdf.text(
        "Lista de Funcionarios",
        15,
        15
    );


    let y = 25;


    pdf.setFontSize(10);


    


    // CABEÇALHO

pdf.text("Nome", 10, y);
pdf.text("Horas", 60, y);
pdf.text("Credito", 85, y);
pdf.text("Vale", 120, y);
pdf.text("VT", 155, y);
pdf.text("Uniodonto", 175, y);
pdf.text("Valor Domingo", 225, y);


y += 8;


// DADOS DOS FUNCIONÁRIOS

funcionarios.forEach(function(funcionario){


    pdf.text(
        String(funcionario.nome || ""),
        10,
        y
    );


    pdf.text(
        String(funcionario.horaExtra || 0),
        60,
        y
    );


    pdf.text(
        "R$ " + Number(funcionario.credito || 0).toFixed(2),
        85,
        y
    );


    pdf.text(
        "R$ " + Number(funcionario.vale || 0).toFixed(2),
        120,
        y
    );


    pdf.text(
        String(funcionario.valeTransporte || ""),
        155,
        y
    );


    pdf.text(
        "R$ " + Number(funcionario.uniodonto || 0).toFixed(2),
        175,
        y
    );


    pdf.text(
        "R$ " + Number(funcionario.valorDomingo || 0).toFixed(2),
        225,
        y
    );


    y += 8;


    if(y > 190){

        pdf.addPage();

        y = 20;

    }


});

    pdf.save("lista-funcionarios.pdf");

}