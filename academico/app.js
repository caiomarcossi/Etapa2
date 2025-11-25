const express = require('express');
const mysql = require('mysql2');
const session = require('express-session');
const crypto = require('crypto');
const app = express();
const porta = 3000;

app.set('view engine', 'ejs');
app.use('/public', express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // necessário para receber JSON via fetch()

// Configuração de sessão
app.use(session({
  secret: 'd2aut3_secret_key_2025', // Altere para uma chave secreta forte em produção
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, // true se usar HTTPS
    maxAge: 1000 * 60 * 60 * 24 // 24 horas
  }
}));

const pool = mysql.createPool({
  host: '10.100.16.78',
  user: 'd2aut3',
  password: 'd2aut3',
  database: 'd2aut3'
});

// Função para gerar hash SHA256
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Middleware de autenticação
function requireAuth(req, res, next) {
  if (req.session && req.session.usuario) {
    return next();
  }
  res.redirect('/login');
}

/* Rota de login - página inicial */
app.get('/', (req, res) => {
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  if (req.session && req.session.usuario) {
    return res.redirect('/home');
  }
  res.render('login', { erro: null });
});

/* Rota de autenticação */
app.post('/login', (req, res) => {
  const { matricula, senha } = req.body;

  if (!matricula || !senha) {
    return res.render('login', { erro: 'Matrícula e senha são obrigatórios' });
  }

  const senhaHash = hashPassword(senha);
  
  const query = `
    SELECT u.matricula, a.nome
    FROM usuarios u
    JOIN alunos a ON a.matricula = u.matricula
    WHERE u.matricula = ? AND u.senha = ?
  `;

  pool.query(query, [matricula, senhaHash], (err, results) => {
    if (err) {
      console.error(err);
      return res.render('login', { erro: 'Erro ao processar login' });
    }

    if (results.length === 0) {
      return res.render('login', { erro: 'Matrícula ou senha inválidos' });
    }

    // Criar sessão
    req.session.usuario = {
      matricula: results[0].matricula,
      nome: results[0].nome
    };

    res.redirect('/home');
  });
});

/* Rota home - área autenticada */
app.get('/home', requireAuth, (req, res) => {
  res.render('home', { usuario: req.session.usuario });
});

/* Rota de logout */
app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
    }
    res.redirect('/login');
  });
});

app.get('/notas', requireAuth, (req, res) => {
  const matricula = req.session.usuario.matricula;
  //console.log(matricula);
  const query = `
    SELECT d.nome AS disciplina, n.N1 AS nota
    FROM notas n
    JOIN alunos a ON a.id = n.aluno_id
    JOIN disciplinas d ON d.id = n.disciplina_id
    WHERE a.matricula = ?
  `;
  pool.query(query, [matricula], (err, results) => {
    if (err){
        console.log(err);
        return res.send("Erro na consulta"+err);
    } 
    res.render('notas', { notas: results, usuario: req.session.usuario });
  });
});

app.get('/estatistica', requireAuth, (req, res) => {

  const matricula = req.session.usuario.matricula;

  const queryMaior = `
    SELECT d.nome as disciplina, n.N1 as nota
    FROM notas n
    JOIN alunos a ON a.id = n.aluno_id
    JOIN disciplinas d ON d.id = n.disciplina_id
    WHERE a.matricula = ?
    ORDER BY n.N1 DESC
    LIMIT 1
  `;
  const queryMenor = `
    SELECT d.nome as disciplina, n.N1 as nota
    FROM notas n
    JOIN alunos a ON a.id = n.aluno_id
    JOIN disciplinas d ON d.id = n.disciplina_id
    WHERE a.matricula = ?
    ORDER BY n.N1 ASC
    LIMIT 1
  `;

  const queryMedia = `
    SELECT AVG(n.N1) AS media
    FROM notas n
  `;

  const queryDesvio = `
    SELECT STD(n.N1) AS desvio
    FROM notas n
  `;

  const queryMedia_aluno = `
    SELECT AVG(n.N1) AS media
    FROM notas n
    JOIN alunos a ON a.id = n.aluno_id
    JOIN disciplinas d ON d.id = n.disciplina_id
    WHERE a.matricula = ?
  `;

  const queryDesvio_aluno = `
    SELECT STD(n.N1) AS desvio
    FROM notas n
    JOIN alunos a ON a.id = n.aluno_id
    JOIN disciplinas d ON d.id = n.disciplina_id
    WHERE a.matricula = ?
  `;

  pool.query(queryMaior, [matricula], (err, maiorResult) => {
    if (err) return res.send("Erro na consulta maior"+err);
    pool.query(queryMenor, [matricula], (err, menorResult) => {
      if (err) return res.send("Erro na consulta menor"+err);
      pool.query(queryMedia, (err, mediaResult) => {
        if (err) return res.send("Erro na consulta mÃ©dia"+err);
        pool.query(queryDesvio, (err, desvioResult) => {
          if (err) return res.send("Erro na consulta desvio"+err);
          pool.query(queryMedia_aluno, [matricula], (err, media_alunoResult) => {
            if (err) return res.send("Erro na consulta mÃ©dia"+err);
            pool.query(queryDesvio_aluno, [matricula], (err, desvio_alunoResult) => {
              if (err) return res.send("Erro na consulta desvio"+err);
              console.log(maiorResult);
              console.log(menorResult);
              console.log(mediaResult);
              console.log(desvioResult);
              console.log(media_alunoResult);
              console.log(desvio_alunoResult);
              res.render('estatistica', {
                maiorNota: maiorResult,
                menorNota: menorResult,
                media: mediaResult,
                desvio: desvioResult,
                media_aluno: media_alunoResult,
                desvio_aluno: desvio_alunoResult, 
                usuario: req.session.usuario
              });
            });
          });
        });
      });
    });
  });
});

/* Rota /editar - listar todas as disciplinas e a nota (se houver) para a matrícula */
app.get('/editar_notas', requireAuth, (req, res) => {
  const matricula = req.session.usuario.matricula;

  // Subconsulta: obtém o id do aluno pela matrícula e associa notas (se existirem)
  const query = `
    SELECT 
      d.id AS disciplina_id,
      d.nome AS disciplina,
      n.N1 AS nota
    FROM disciplinas d
    LEFT JOIN notas n 
      ON n.disciplina_id = d.id 
      AND n.aluno_id = (SELECT id FROM alunos WHERE matricula = ? LIMIT 1)
    ORDER BY d.nome
  `;

  pool.query(query, [matricula], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro na consulta: " + err);
    }
    res.render('editar', { disciplinas: results, usuario: req.session.usuario });
  });
});


/* Atualizar nota existente */
app.post('/atualizar-nota', requireAuth, (req, res) => {
  const { matricula, disciplina, nota } = req.body;
  if (!matricula || !disciplina || nota === undefined || nota === null) {
    return res.status(400).send("Parâmetros inválidos.");
  }

  const query = `
    UPDATE notas n
    JOIN alunos a ON a.id = n.aluno_id
    JOIN disciplinas d ON d.id = n.disciplina_id
    SET n.N1 = ?
    WHERE a.matricula = ? AND d.nome = ?
  `;
  pool.query(query, [nota, matricula, disciplina], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro ao atualizar nota");
    }
    // Se não houver linhas atualizadas (por exemplo: nota inexistente), retornar 404
    if (result.affectedRows === 0) {
      return res.status(404).send("Nota não encontrada para atualizar");
    }
    res.status(200).send("Nota atualizada com sucesso");
  });
});

/* Adicionar nova nota (somente se não existir) */
app.post('/adicionar-nota', requireAuth, (req, res) => {
  const { matricula, disciplina, nota } = req.body;
  if (!matricula || !disciplina || nota === undefined || nota === null) {
    return res.status(400).send("Parâmetros inválidos.");
  }

  // Insere uma nova linha em notas somente se não existir uma para o aluno+disciplina
  const query = `
    INSERT INTO notas (aluno_id, disciplina_id, N1)
    SELECT a.id, d.id, ?
    FROM alunos a
    JOIN disciplinas d ON d.nome = ?
    WHERE a.matricula = ?
      AND NOT EXISTS (
        SELECT 1 FROM notas n
        WHERE n.aluno_id = a.id AND n.disciplina_id = d.id
      )
  `;
  pool.query(query, [nota, disciplina, matricula], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro ao adicionar nota");
    }
    if (result.affectedRows === 0) {
      // Não inseriu: pode ser porque já existe nota, ou aluno/disciplinas não encontradas
      return res.status(409).send("Já existe nota ou aluno/disciplinas inválidos");
    }
    res.status(200).send("Nota adicionada com sucesso");
  });
});

/* Rota /editar_aluno - obter dados do aluno para edição */
app.get('/editar_aluno', requireAuth, (req, res) => {

  const matricula = req.session.usuario.matricula;
  const query = `
    SELECT id, nome, email, matricula
    FROM alunos
    WHERE matricula = ?
    LIMIT 1
  `;

  pool.query(query, [matricula], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro na consulta: " + err);
    }
    if (results.length === 0) {
      return res.status(404).send("Aluno não encontrado");
    }
    res.render('editar_aluno', { aluno: results[0], usuario: req.session.usuario });
  });
});

/* Rota /salvar_aluno - salvar dados editados do aluno */
app.post('/salvar_aluno', requireAuth, (req, res) => {
  const { matricula, nome, email } = req.body;
  
  if (!matricula || !nome || !email) {
    return res.status(400).send("Parâmetros inválidos.");
  }

  const query = `
    UPDATE alunos
    SET nome = ?, email = ?
    WHERE matricula = ?
  `;

  pool.query(query, [nome, email, matricula], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro ao atualizar dados do aluno");
    }
    if (result.affectedRows === 0) {
      return res.status(404).send("Aluno não encontrado");
    }
    res.status(200).send("Dados do aluno atualizados com sucesso");
  });
});

app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}.`);
  console.log(`MySql em: ${pool.config.connectionConfig.host}`);
});