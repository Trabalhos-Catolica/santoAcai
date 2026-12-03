# Santo Açaí

> **Divino no sabor, incomparável na cremosidade.**

Site de delivery de açaí desenvolvido como projeto de **Desenvolvimento Web e UI/UX**. A proposta é permitir que o cliente conheça a marca, veja os produtos, tamanhos, acompanhamentos e combos, acesse sua conta e confira o carrinho, em uma interface adaptada para computador e celular.

---

##  Sumário

- [Objetivo](#-objetivo)
- [Páginas e funcionalidades](#-páginas-e-funcionalidades)
- [Cardápio](#-cardápio)
- [UI/UX](#-uiux)
- [Tecnologias](#-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como executar](#-como-executar)
- [Limitações e próximos passos](#-limitações-e-próximos-passos)
- [Equipe](#-equipe)

---

##  Objetivo

Criar uma experiência de pedido simples e visualmente atrativa para uma loja de açaí, com o conceito **"Seu açaí, do seu jeito"**: o cliente escolhe o tamanho, o creme e os acompanhamentos e recebe o pedido em casa.

---

##  Páginas e funcionalidades

| Página | Arquivo | Descrição |
|---|---|---|
| Home | `index.html` | Apresentação da marca, destaques, diferenciais, galeria, depoimentos e chamada para o pedido |
| Produtos | `produtos.html` | Açaís, tamanhos, acompanhamentos e combos |
| Sobre nós | `sobre.html` | Apresentação da Santo Açaí e de sua proposta |
| Avaliações | `avaliacoes.html` | Opiniões dos clientes sobre os produtos e o serviço |
| Login | `login.html` | Acesso por telefone ou e-mail e senha |
| Cadastro | `register.html` | Criação de conta |
| Carrinho | `carrinho.html` | Itens do pedido e resumo de valores |

### Home
- Seção principal com chamada para os produtos
- Faixa com a hashtag `#SANTOAÇAÍ`
- Produtos em destaque e diferenciais da marca
- Seção "Monte seu açaí", galeria e depoimentos
- Animação de entrada dos elementos durante a rolagem (`IntersectionObserver`)
- Rodapé reutilizável criado como Web Component (`<site-footer>`)

### Carrinho
- Aumentar e diminuir a quantidade de cada item (mínimo de 1)
- Remover itens
- Cálculo automático de subtotal, taxa de entrega (R$ 4,20) e total
- Aviso de carrinho vazio, com o botão de finalizar desativado
- Exibição do endereço e do tempo estimado de entrega (dados de exemplo)

### Login e cadastro
- Validação de campos obrigatórios
- Verificação de senhas iguais no cadastro
- Aceite dos Termos de Uso e da Política de Privacidade
- Botões de acesso com Google e Apple (apenas interface)

---

##  Cardápio

**Açaís**

| Produto | A partir de |
|---|---|
| Açaí com leite ninho | R$ 16,90 |
| Açaí com banana e granola | R$ 19,90 |
| Açaí com morango | R$ 22,90 |

**Tamanhos**

| Tamanho | Preço |
|---|---|
| 300 ml | R$ 16,90 |
| 500 ml | R$ 21,90 |
| 700 ml | R$ 26,90 |

**Acompanhamentos**
- **Frutas:** morango, kiwi, banana e maçã
- **Crocantes:** amendoim, granola, m&m e cereal
- **Doces:** Kitkat, Snickers e trufa
- **Caldas:** chocolate, morango, laranja e caramelo

**Combos**

| Combo | Itens | Preço |
|---|---|---|
| Casal | 2 açaís de 500 ml, 4 acompanhamentos e 2 bebidas | ~~R$ 59,90~~ R$ 49,90 |
| Família | 2 açaís de 700 ml, 1 de 500 ml e acompanhamentos | ~~R$ 79,90~~ R$ 64,90 |

---

## UI/UX

### Paleta principal

| Cor | Hex |
|---|---|
| Roxo escuro | `#4B006E` |
| Roxo | `#7A1FA2` |
| Magenta | `#E91E63` |
| Rosa | `#F8BBD0` |
| Branco | `#FFFDFF` |

### Tipografia
- **Montserrat:** fonte principal
- **Inter:** textos de apoio na página de produtos

### Decisões de design
- Cores inspiradas no açaí, reforçando a identidade da marca
- Formas em onda (SVG) para ligar as seções e remeter à cremosidade
- Botões de chamada para ação em pontos estratégicos
- Informações organizadas em cartões, facilitando a comparação
- Layout responsivo, com menu adaptado para telas menores

### Acessibilidade
- Idioma da página definido como `pt-BR`
- Textos alternativos nas imagens informativas
- Atributos ARIA no menu e nos botões com ícones
- Menu mobile que fecha com a tecla `Esc`

---

## Tecnologias

- **HTML5:** estrutura semântica das páginas
- **CSS3:** estilização, variáveis e media queries
- **JavaScript:** interações, sem frameworks
- **SVG:** ícones e elementos decorativos
- **Google Fonts:** tipografia
- **Git e GitHub:** versionamento

---

## Estrutura do projeto

```text
santoAcai/
├── README.md
└── webProject/
    └── Santoacai/
        ├── index.html
        ├── produtos.html
        ├── sobre.html
        ├── avaliacoes.html
        ├── login.html
        ├── register.html
        ├── carrinho.html
        ├── style.css          # estilos de login, cadastro, carrinho e base de produtos
        ├── produtos.css       # estilos da página de produtos
        ├── carrinho.css
        ├── script.js          # menu e formulários de login e cadastro
        ├── carrinho.js        # lógica do carrinho
        ├── css/
        │   ├── base.css
        │   ├── home.css
        │   └── components/    # header.css e footer.css
        ├── js/
        │   ├── script.js      # animações da home
        │   └── components/    # site-header.js e site-footer.js
        ├── assets/            # imagens de login e cadastro
        └── img/               # imagens e ícones
```

## Equipe

| Nome                             | Função                       | GitHub |
|Ana Clara de Paula Neutzling      | index.html                   | https://github.com/ananeutzling
|Erick Franklin Liberatori Misadre | login.html e cadastro.html   | https://github.com/Misadre
|Isabelle Araújo Rita              | produtos.html                | https://github.com/isabellerita
|Luisa Vieira Paiva Correa         | sobre.html e avaliacoes.html | https://github.com/lvieirapaivacorrea-cloud
|Ruan Ricardo de Souza             | carrinho.html                | https://github.com/Ruan-Souza

---

Projeto acadêmico desenvolvido para fins de estudo.
