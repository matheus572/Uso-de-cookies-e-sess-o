import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";

const host = "0.0.0.0";
const porta = 3000;
var listaprodutos = [];
var usuarioLogado = false;
const server = express();
server.use(session({
    secret:"Minh4Ch4v3S3cr3t4",
    resave: true,
    saveUninitialized: true,
    cookie: {
        maxAge: 1000 * 60 * 10
    }
}));
server.use(cookieParser());
server.use(express.urlencoded({extended: true}));

server.get("/", verificarUsuarioLogado, (requisicao, resposta) => {
    let ultimoAcesso = requisicao.cookies?.ultimoAcesso;
    if (usuarioLogado){
        resposta.redirect("/cadastroprodutos");
    }
    const data = new Date();
    resposta.cookie("ultimoAcesso",data.toLocaleString());
    resposta.setHeader("Content-Type", "text/html");
    resposta.write(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Menu do Sistema</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    
    <style>
        /* Pequeno ajuste para o hover dos links ficarem mais bonitos */
        .navbar-nav .nav-link {
            transition: color 0.3s;
        }
        .navbar-nav .nav-link:hover {
            color: #ffc107 !important; /* Cor amarela de destaque ao passar o mouse */
        }
    </style>
</head>
<body class="bg-light">

    <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div class="container">
            <a class="navbar-brand fw-bold" href="/">
                <i class="bi bi-box-seam-fill me-2"></i>Sistema
            </a>

            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuPrincipal" aria-controls="menuPrincipal" aria-expanded="false" aria-label="Alternar navegação">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="menuPrincipal">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <a class="nav-link active" aria-current="page" href="/">Home</a>
                    </li>
                    
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Cadastros
                        </a>
                        <ul class="dropdown-menu shadow">
                            <li><a class="dropdown-item" href="/cadastroprodutos">Produtos</a></li>
                        </ul>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link" href="/listarprodutos">Listar Produtos</a>
                    </li>
                </ul>

                <div class="d-flex align-items-center text-white gap-3 flex-wrap">
                    <small class="text-secondary d-none d-lg-block">
                        <i class="bi bi-clock me-1"></i>
                        ${ultimoAcesso || "Primeiro acesso"}
                    </small>
                    
                    <a href="/logout" class="btn btn-outline-danger btn-sm px-4">
                        <i class="bi bi-box-arrow-right me-1"></i> Sair
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <div class="container mt-5">
        <div class="alert alert-info shadow-sm">
            <h4>Bem-vindo ao Painel</h4>
            <p>Selecione uma opção no menu acima.</p>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
</body>
</html>
    `);
    resposta.end();
});

server.get("/cadastroprodutos", verificarUsuarioLogado, (requisicao,resposta) => {
    resposta.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Cadastro de Produtos</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
            </head>
             <body>
                <div class="container mt-4">
                    <h1 class="text-center">Cadastro de Produtos</h1>
                    
                    <form method="POST" action="/adicionarprodutos" class="border p-4 rounded shadow-sm bg-light" novalidate>
                        
                        <div class="mb-3">
                            <label for="codigo" class="form-label">Código de barras</label>
                            <input type="text" id="codigo" name="codigo" class="form-control" >
                        </div>

                        <div class="mb-3">
                            <label for="preco" class="form-label">Preço de custo</label>
                            <input type="text" id="preco" name="preco" class="form-control" />
                        </div>

                        <div class="mb-3">
                            <label for="descricao" class="form-label">Descrição do produto</label>
                            <input type="text" id="descricao" name="descricao" class="form-control" />
                        </div>

                        <div class="mb-3">
                            <label for="venda" class="form-label">Preço de venda</label>
                            <input type="text" id="venda" name="venda" class="form-control" />
                        </div>

                        <div class="mb-3">
                            <label for="validade" class="form-label">Data de validade</label>
                            <input type="text" id="validade" name="validade" class="form-control"/>
                        </div>

                        <div class="mb-3">
                            <label for="estoque" class="form-label">Quantidade em estoque</label>
                            <input type="tel" id="estoque" name="estoque" class="form-control" />
                        </div>

                        <div class="mb-3">
                            <label for="fabricante" class="form-label">Nome do fabricante</label>
                            <input type="text" id="fabricante" name="fabricante" class="form-control" />
                        </div>
                        
                        <div class="d-flex gap-2">
                             <button class="btn btn-primary" type="submit">Cadastrar</button>
                            <a class="btn btn-secondary" href="/">Voltar</a>
                        </div>
                    </form>
                </div>
            </body>
        </html>
    `);
})

server.post('/adicionarprodutos', verificarUsuarioLogado, (requisicao, resposta) => {
    const codigo = requisicao.body.codigo;
    const preco = requisicao.body.preco;
    const descricao = requisicao.body.descricao;
    const venda = requisicao.body.venda;
    const validade = requisicao.body.validade;
    const estoque = requisicao.body.estoque;
    const fabricante = requisicao.body.fabricante;

    listaprodutos.push({codigo, preco, descricao, venda, validade, estoque, fabricante});
    resposta.redirect("/listarprodutos");

    });

server.get("/listarprodutos", verificarUsuarioLogado, (requisicao, resposta) => {
    let ultimoAcesso = requisicao.cookies?.ultimoAcesso;
    const data = new Date();
    resposta.cookie("ultimoAcesso",data.toLocaleString());
    resposta.setHeader("Content-Type", "text/html");
    let conteudo = `
<!DOCTYPE html>
<html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Gestão de Produtos</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        
        <style>
            body { background-color: #f8f9fa; }
            .table-hover tbody tr:hover { background-color: rgba(13, 110, 253, 0.05); }
        </style>
    </head>
    <body>
        <div class="container mt-5">
            
            <div class="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 class="fw-bold text-primary"><i class="bi bi-box-seam me-2"></i>Estoque</h2>
                    <p class="text-muted mb-0">Gerenciamento de inventário</p>
                </div>
                
                <div class="card border-0 shadow-sm bg-white">
                    <div class="card-body py-2 px-3 d-flex align-items-center text-secondary">
                        <i class="bi bi-clock-history fs-5 me-2"></i>
                        <div>
                            <small class="d-block text-uppercase" style="font-size: 0.7rem; font-weight: bold;">Último acesso</small>
                            <span class="fw-medium">${ultimoAcesso || "Primeiro acesso"}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card shadow-sm border-0">
                <div class="card-body p-0">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle mb-0">
                            <thead class="table-light text-secondary">
                                <tr>
                                    <th scope="col" class="text-center"><i class="bi bi-upc-scan me-1"></i>Cod.</th>
                                    <th scope="col">Produto</th>
                                    <th scope="col">Fabricante</th>
                                    <th scope="col" class="text-center">Validade</th>
                                    <th scope="col" class="text-center">Estoque</th>
                                    <th scope="col" class="text-end">Custo</th>
                                    <th scope="col" class="text-end">Preço de venda</th>
                                </tr>
                            </thead>
                            <tbody>`;
            
            // Loop de Produtos
            for (let i = 0; i < listaprodutos.length; i++) {
                conteudo += `
                <tr>
                    <td class="text-center fw-bold text-secondary">${listaprodutos[i].codigo}</td>
                    <td>
                        <span class="fw-bold text-dark">${listaprodutos[i].descricao}</span>
                    </td>
                    <td><span class="badge bg-light text-dark border">${listaprodutos[i].fabricante}</span></td>
                    <td class="text-center text-muted small">${listaprodutos[i].validade}</td>
                    <td class="text-center">
                        <span class="badge bg-primary rounded-pill">${listaprodutos[i].estoque}</span>
                    </td>
                    <td class="text-end text-danger">R$ ${listaprodutos[i].preco}</td>
                    <td class="text-end text-success fw-bold">R$ ${listaprodutos[i].venda}</td>
                </tr>
                `;
            }

            conteudo += `
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="card-footer bg-white p-3 border-top-0 d-flex gap-2">
                    <a href="/cadastroprodutos" class="btn btn-primary">
                        <i class="bi bi-plus-lg me-1"></i> Novo Produto
                    </a>
                    <a href="/" class="btn btn-outline-secondary">
                        <i class="bi bi-arrow-left me-1"></i> Voltar
                    </a>
                </div>
            </div>

        </div>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    </body>
</html>
`
    resposta.send(conteudo);
});

server.get("/login", (requisicao, resposta) => {
    resposta.send(`
        <!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Login do Sistema</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-9ndCyUaIbzAi2FUVXJi0CjmCapSmO7SnpJef0486qhLnuZ2cdeRhO02iuK6FUUVM" crossorigin="anonymous">

    <style>
        /* Um fundo gradiente suave para deixar mais elegante */
        body {
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }
    </style>
</head>

<body class="d-flex align-items-center justify-content-center vh-100">

    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-6 col-lg-4">
                
                <div class="card shadow-lg border-0 rounded-3">
                    <div class="card-body p-4 p-sm-5">
                        
                        <h3 class="card-title text-center mb-4 fw-light fs-2">Login</h3>
                        
                        <form action='/login' method='POST' class="needs-validation" novalidate>
                            
                            <div class="form-floating mb-3">
                                <input type="text" class="form-control" id="usuario" name="usuario" placeholder="Seu usuário" >
                                <label for="usuario">Usuário</label>
                            </div>

                            <div class="form-floating mb-3">
                                <input type="password" class="form-control" id="senha" name="senha" placeholder="Sua senha" >
                                <label for="senha">Senha</label>
                            </div>

                            <div class="d-grid gap-2 mt-4">
                                <button class="btn btn-primary btn-lg" type="submit">Entrar</button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-geWF76RCwLtnZ8qwWowPQNguL3RmwHVBC9FhGdlKrxdiJJigb/j/68SIy3Te4Bkz"
        crossorigin="anonymous"></script>
</body>

</html>
    `);
});

server.post("/login", (requisicao, resposta) => {
    const {usuario, senha} = requisicao.body;

    if (usuario === "admin" && senha === "admin"){
        requisicao.session.dadosLogin= {
            nome: "Administrador", 
            logado: true
        };
        resposta.redirect("/");
    } else {
        resposta.write(`
            
        <!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Login do Sistema</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-9ndCyUaIbzAi2FUVXJi0CjmCapSmO7SnpJef0486qhLnuZ2cdeRhO02iuK6FUUVM" crossorigin="anonymous">

    <style>
        /* Um fundo gradiente suave para deixar mais elegante */
        body {
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }
    </style>
</head>

<body class="d-flex align-items-center justify-content-center vh-100">

    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-6 col-lg-4">
                
                <div class="card shadow-lg border-0 rounded-3">
                    <div class="card-body p-4 p-sm-5">
                        
                        <h3 class="card-title text-center mb-4 fw-light fs-2">Login</h3>
                        
                        <form action='/login' method='POST' class="needs-validation" novalidate>
                            
                            <div class="form-floating mb-3">
                                <input type="text" class="form-control" id="usuario" name="usuario" placeholder="Seu usuário" >
                                <label for="usuario">Usuário</label>
                            </div>

                            <div class="form-floating mb-3">
                                <input type="password" class="form-control" id="senha" name="senha" placeholder="Sua senha" >
                                <label for="senha">Senha</label>
                            </div>

                            <div class="d-grid gap-2 mt-4">
                                <button class="btn btn-primary btn-lg" type="submit">Entrar</button>
                            </div>

                        </form>

                        <div class="alert alert-danger mt-4 d-flex align-items-center" role="alert">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-exclamation-triangle-fill flex-shrink-0 me-2" viewBox="0 0 16 16">
                                <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                            </svg>
                            <div>
                                Usuário ou senha inválidos
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-geWF76RCwLtnZ8qwWowPQNguL3RmwHVBC9FhGdlKrxdiJJigb/j/68SIy3Te4Bkz"
        crossorigin="anonymous"></script>
</body>

</html>
        `);
    }
    
});

server.get("/logout",(requisicao, resposta) =>{
    requisicao.session.destroy();
    resposta.redirect("/login");
});

function verificarUsuarioLogado(requisicao, resposta, proximo) {
    if (requisicao.session.dadosLogin?.logado){ 
        proximo();
    } else {
        resposta.redirect("/login");
    }
    
}

server.listen(porta, host, () => {
    console.log(`Servidor rodando em http://${host}:${porta}`)
});