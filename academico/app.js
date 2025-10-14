const express = require('express');
const mysql = require('mysql2');
const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

const pool = mysql.createPool({
  host: '10.100.16.110',
  user: 'd2aut3_B',
  password: 'd2aut3_B',
  database: 'd2aut3_B'
});

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/notas', (req, res) => {
  const matricula = req.body.matricula;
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
    res.render('notas', { notas: results, matricula });
  });
});

app.post('/estatistica', (req, res) => {
  /*const maiorNota = {nota: 28, disciplina: "disciplina 1"};
  const menorNota = {nota: 12, disciplina: "disciplina 2"};
  res.render('estatistica', {
      maiorNota,
      menorNota,
      media: parseFloat(22.35).toFixed(1)
  }); 
  */
  const matricula = req.body.matricula;
  console.log(matricula);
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
                desvio_aluno: desvio_alunoResult
              });
            });
          });
        });
      });
    });
  });
});

pp.post('/editar', (req, res) => {
  const matricula = req.body.matricula;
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
    res.render('editar', { notas: results, matricula });
  });
});

try {
    app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000.');
  });
} catch (err) {
  console.log(err)
}