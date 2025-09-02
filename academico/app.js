const express = require('express');
const mysql = require('mysql2');
const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

const pool = mysql.createPool({
  host: '192.168.0.105',
  user: 'd2aut1_A',
  password: 'd2aut1_A',
  database: 'd2aut1_A'
});

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/notas', (req, res) => {
  const matricula = req.body.matricula;
  console.log(matricula);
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
        return res.send("Erro na consulta");
    } 
    res.render('notas', { notas: results, matricula });
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000.');
});