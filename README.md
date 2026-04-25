# Cadastro de Usuário

Aplicação Spring Boot para cadastro e consulta de usuários com frontend estático embutido.

## Visão geral

- Backend em Java 26 com Spring Boot 4.0.3
- Banco de dados em memória H2
- API REST para criar, buscar, atualizar e deletar usuários
- Frontend estático servido em `src/main/resources/static`

## Funcionalidades

- `POST /usuario` — criar usuário
- `GET /usuario?email={email}` — buscar usuário por email
- `PUT /usuario?id={id}` — atualizar usuário por ID
- `DELETE /usuario?email={email}` — deletar usuário por email

## Como rodar

No Windows:

```powershell
cd C:\Users\Pedro\IdeaProjects\cadastro-usuario
./mvnw.cmd spring-boot:run
```

No Linux/macOS:

```bash
./mvnw spring-boot:run
```

Acesse o frontend em:

```text
http://localhost:8080/
```

A console do H2 está disponível em:

```text
http://localhost:8080/h2-console
```

Use os dados de conexão padrão:

- JDBC URL: `jdbc:h2:mem:usuario`
- Usuário: `sa`
- Senha: <vazio>

## Estrutura do projeto

- `src/main/java` — código-fonte do backend
- `src/main/resources/static` — frontend HTML/CSS/JS
- `pom.xml` — configurações do Maven
- `.gitignore` — arquivos ignorados pelo Git

## Como contribuir

1. Faça um fork do repositório
2. Crie uma branch nova: `git checkout -b feature/nome-da-funcionalidade`
3. Commit suas alterações
4. Faça um pull request com a sua melhoria

## CI

Este repositório inclui um workflow GitHub Actions que compila o projeto com Maven em cada push ou pull request.
