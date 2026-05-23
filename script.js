import { Livro } from "./classes/livro.js";
import { Usuario } from "./classes/usuario.js";
import { Emprestimo } from "./classes/emprestimo.js";

let livros = [];
let usuarios = [];
let emprestimos = [];

document.getElementById("btnAdicionarLivro").addEventListener("click", adicionarLivro);

function adicionarLivro() {
    let titulo = document.getElementById("titulo").value;
    let autor = document.getElementById("autor").value;

    if (titulo === "" || autor === "") {
        alert("Preencha todos os campos!");
        return;
    }
    let novoLivro = new Livro(titulo, autor);
    livros.push(novoLivro);
    salvarDados();
    atualizarListaLivros();

    document.getElementById("titulo").value = "";
    document.getElementById("autor").value = "";

    atualizarListaLivros();
    atualizarSelectLivros();



}

function atualizarListaLivros() {
    let lista = document.getElementById("listaLivros");
    lista.innerHTML = "";

    livros.forEach((livro, index) => {
        let item = document.createElement("li");
        item.textContent = `${livro.titulo} - ${livro.autor}`;

        let botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.onclick = function () {
            const confirmar = confirm(`Excluir "${livro.titulo}"?`);
            if (confirmar) {
                livros.splice(index, 1);
                salvarDados();
                atualizarListaLivros();
                atualizarSelectLivros();
            }
        };
        item.appendChild(botaoRemover);
        lista.appendChild(item);

    });
}
document.getElementById("btnAdicionarUsuario").addEventListener("click", adicionarUsuario);

function adicionarUsuario() {
    let nome = document.getElementById("nome").value;
    let cpf = document.getElementById("cpf").value;

    const cpfLimpo = cpf.trim();

    const cpfExiste = usuarios.some(u => u.cpf === cpfLimpo);

    if (cpfExiste) {
        alert("Usuário já cadastrado com esse CPF!");
        return;
    }

    if (nome === "" || cpf === "") {
        alert("Preencha todos os campos!");
        return;
    }
    let novoUsuario = new Usuario(nome, cpfLimpo);
    usuarios.push(novoUsuario);
    salvarDados();
    atualizarListaUsuarios();

    document.getElementById("nome").value = "";
    document.getElementById("cpf").value = "";

    atualizarListaUsuarios();
    atualizarSelectUsuarios();

}
function atualizarListaUsuarios() {
    let lista = document.getElementById("listaUsuarios");
    lista.innerHTML = "";

    usuarios.forEach((usuario, index) => {
        let item = document.createElement("li");
        item.textContent = `${usuario.nome} - ${usuario.cpf}`;

        let botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.onclick = function () {
            const confirmar = confirm(`Excluir "${usuario.nome}"?`);
            if (confirmar) {
                usuarios.splice(index, 1);
                salvarDados();
                atualizarListaUsuarios();
                atualizarSelectUsuarios;
            }
        };
        item.appendChild(botaoRemover);
        lista.appendChild(item);
    });
}
function atualizarSelectLivros() {
    const select = document.getElementById("selectLivro");
    select.innerHTML = '<option value="">Selecione um livro</option>';

    livros.forEach((livro, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${livro.titulo}`;

        select.appendChild(option);
    });
}

function atualizarSelectUsuarios() {
    const select = document.getElementById("selectUsuario");
    select.innerHTML = '<option value="">Selecione um usuário</option>';

    usuarios.forEach((usuario, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${usuario.nome}`;

        select.appendChild(option);
    });
}
document.getElementById("btnEmprestar").addEventListener("click", emprestarLivro);
function emprestarLivro() {
    const indexLivro = document.getElementById("selectLivro").value;
    const indexUsuario = document.getElementById("selectUsuario").value;

    if (indexLivro === "" || indexUsuario === "") {
        alert("Selecione um livro e um usuario!");
        return;
    }
    const livro = livros[indexLivro];
    const usuario = usuarios[indexUsuario];

    if (!livro.disponivel) {
        alert("Esse livro já está emprestado!");
        return;
    }
    const novoEmprestimo = {
        livro: livro,
        usuario: usuario,
        devolvido: false
    };
    emprestimos.push(novoEmprestimo);

    livro.disponivel = false;
    salvarDados()

    atualizarListaEmprestimos();


}
function atualizarListaEmprestimos() {
    const lista = document.getElementById("listaEmprestimos");
    lista.innerHTML = "";

    emprestimos.forEach((emp, index) => {
        if (!emp.devolvido) {
            const item = document.createElement("li");
            item.textContent = `${emp.usuario.nome} pegou "${emp.livro.titulo}"`;

            const botaoDevolver = document.createElement("button");
            botaoDevolver.textContent = "Devolver";

            botaoDevolver.onclick = function () {
                emp.devolvido = true;
                emp.livro.disponivel = true;
                salvarDados();
                atualizarListaEmprestimos();
                atualizarListaUsuarios();
            };
            item.appendChild(botaoDevolver);
            lista.appendChild(item);

        }
    });
}
function salvarDados() {
    localStorage.setItem("livros", JSON.stringify(livros));
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    localStorage.setItem("emprestimos", JSON.stringify(emprestimos));
}

function carregarDados() {
    const livrosSalvos = localStorage.getItem("livros");
    const usuariosSalvos = localStorage.getItem("usuarios");
    const emprestimosSalvos = localStorage.getItem("emprestimos");

    if (livrosSalvos) {
        livros = JSON.parse(livrosSalvos);
        livros.forEach(livro => {
            if (livro.disponivel === undefined) {
                livro.disponivel = true;
            }
        });
    }

    if (usuariosSalvos) {
        usuarios = JSON.parse(usuariosSalvos);
    }

    if (emprestimosSalvos) {
        emprestimos = JSON.parse(emprestimosSalvos);
    }

    atualizarListaLivros();
    atualizarListaUsuarios();
    atualizarSelectLivros();
    atualizarSelectUsuarios();
    atualizarListaEmprestimos();
}
carregarDados();