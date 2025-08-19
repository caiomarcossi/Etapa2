-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Tempo de geração: 19/08/2025 às 17:20
-- Versão do servidor: 8.0.43-0ubuntu0.24.04.1
-- Versão do PHP: 8.3.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `d2aut3_A`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `alunos`
--

CREATE TABLE `alunos` (
  `id` int NOT NULL,
  `nome` varchar(255) NOT NULL,
  `matricula` varchar(50) NOT NULL,
  `email` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Despejando dados para a tabela `alunos`
--

INSERT INTO `alunos` (`id`, `nome`, `matricula`, `email`) VALUES
(1, 'José da Silva', '123456', 'jose@gmail.com'),
(2, 'Ana Beatriz Gomes Cipriano', '0105365', 'beatrizgomescipriano@gmail.com'),
(3, 'Gabriela Alves dos Reis', '0105432', 'gabriela.alvesreis08@gmail.com'),
(4, 'Diego Valentim Ferreira', '0111220', 'diegovalentimferreiraferreira@gmail.com'),
(5, 'João Luiz Gutz de Paula Vargas', '0105471', 'joaoluizgutzpvargas@gmail.com'),
(6, 'Maria eduarda Fonseca', '0105630', 'mariaeduardaif@yahoo.com'),
(7, 'Gabriel Alvarenga Soares', '0105423', 'gabrielalvarenga380@yahoo.com'),
(8, '', '', ''),
(9, 'Caio Martins', '0079032', 'caiomarcossi2019@gmail.com'),
(10, 'Lunna Coelho', '0078975', 'florenciolunna05@gmail.com'),
(11, 'Gabriela de Ávila Dutra Silva', '0106160', 'gabrieladutra.if@gmail'),
(12, 'Camila dos Santos Sousa', '0105393', 'mila22122008@gmail.com'),
(13, 'Luana Ferreira', '0105607', 'luanaferreiraifmg@gmail.com '),
(15, 'Ian Inácio Souza Anastácio', '0105455', 'iananastacio4@gmail.com'),
(18, 'João Murillo', '0105473', 'jmsmacedo195@gmail.com'),
(19, 'OLAbo SAGUADO', '0105433', '23232');

-- --------------------------------------------------------

--
-- Estrutura para tabela `disciplinas`
--

CREATE TABLE `disciplinas` (
  `id` int NOT NULL,
  `nome` varchar(255) NOT NULL,
  `carga_horaria` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Despejando dados para a tabela `disciplinas`
--

INSERT INTO `disciplinas` (`id`, `nome`, `carga_horaria`) VALUES
(1, 'Sistemas Web', 60),
(4, 'Química', 50),
(14, 'Matematica', 120),
(15, 'História', 72),
(16, 'LINGUAGEM DE PROGRAMAÇÃO', 144),
(18, 'Filosofia', 60),
(19, 'Robótica e sistemas Microcontrolados', 72),
(21, 'Biologia', 72),
(22, 'Instrumentação e Redes Industriais II', 60),
(25, 'geografia', 60),
(26, 'Educação Fisica', 60),
(10750, 'Eletronica ', 90);

-- --------------------------------------------------------

--
-- Estrutura para tabela `notas`
--

CREATE TABLE `notas` (
  `id` int NOT NULL,
  `aluno_id` int NOT NULL,
  `disciplina_id` int NOT NULL,
  `N1` decimal(4,2) DEFAULT NULL,
  `N2` decimal(4,2) DEFAULT NULL,
  `N3` decimal(4,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Despejando dados para a tabela `notas`
--

INSERT INTO `notas` (`id`, `aluno_id`, `disciplina_id`, `N1`, `N2`, `N3`) VALUES
(1, 1, 1, 28.00, NULL, NULL),
(6, 7, 14, 30.00, NULL, NULL),
(7, 19, 14, 0.00, 0.00, 0.00),
(9, 3, 14, 30.00, NULL, NULL),
(12, 13, 21, 21.50, NULL, NULL),
(13, 4, 21, 19.00, 21.00, 25.00),
(14, 3, 4, 30.00, NULL, NULL),
(15, 7, 26, 30.00, NULL, NULL),
(16, 4, 26, 25.00, 25.00, 25.00),
(17, 10, 1, 27.00, NULL, NULL),
(18, 10, 21, 18.00, NULL, NULL),
(19, 6, 18, 30.00, NULL, NULL),
(20, 18, 21, 24.10, NULL, NULL),
(21, 3, 16, 30.00, NULL, NULL),
(22, 7, 16, 29.00, NULL, NULL),
(23, 6, 21, 22.00, NULL, NULL),
(24, 18, 26, 28.00, NULL, NULL),
(25, 18, 10750, 27.40, NULL, NULL),
(26, 7, 21, 22.50, NULL, NULL),
(27, 18, 18, 30.00, NULL, NULL),
(28, 12, 21, 24.40, NULL, NULL),
(29, 11, 15, 22.50, NULL, NULL),
(30, 6, 26, 0.00, NULL, NULL),
(31, 7, 22, 25.30, NULL, NULL),
(32, 18, 25, 26.00, NULL, NULL),
(33, 2, 21, 25.00, NULL, NULL),
(35, 10, 26, 30.00, NULL, NULL),
(36, 10, 10750, 21.00, NULL, NULL),
(37, 18, 15, 22.00, NULL, NULL),
(38, 7, 18, 30.00, NULL, NULL),
(39, 13, 26, 26.00, NULL, NULL),
(40, 13, 10750, 19.00, NULL, NULL),
(41, 18, 22, 27.00, NULL, NULL),
(42, 18, 16, 29.20, NULL, NULL),
(43, 12, 26, 30.00, NULL, NULL),
(44, 5, 14, 3.00, NULL, NULL),
(45, 18, 14, 26.30, NULL, NULL),
(46, 15, 21, 27.30, NULL, NULL),
(47, 7, 10750, 27.00, NULL, NULL),
(48, 18, 4, 29.60, NULL, NULL),
(49, 11, 21, 22.40, NULL, NULL),
(50, 13, 18, 26.00, NULL, NULL),
(51, 13, 25, 19.00, NULL, NULL),
(52, 4, 10750, 21.00, NULL, NULL),
(53, 12, 10750, 25.50, NULL, NULL),
(54, 18, 19, 28.00, NULL, NULL),
(57, 15, 26, 18.00, NULL, NULL),
(58, 18, 1, 27.00, NULL, NULL),
(59, 4, 18, 30.00, NULL, NULL),
(60, 11, 26, 30.00, NULL, NULL),
(61, 7, 4, 24.50, NULL, NULL),
(62, 12, 18, 30.00, NULL, NULL),
(63, 4, 25, 19.00, NULL, NULL),
(64, 7, 19, 28.80, NULL, NULL),
(65, 11, 10750, 24.90, NULL, NULL),
(66, 15, 10750, 26.00, NULL, NULL),
(67, 7, 25, 24.00, NULL, NULL),
(69, 15, 18, 30.00, NULL, NULL),
(70, 10, 18, 30.00, NULL, NULL),
(71, 10, 25, 18.00, NULL, NULL),
(72, 9, 19, 27.00, NULL, NULL),
(73, 4, 15, 19.00, NULL, NULL),
(74, 4, 22, 27.00, NULL, NULL),
(75, 4, 16, 15.00, NULL, NULL),
(76, 4, 14, 10.00, NULL, NULL),
(77, 15, 25, 20.50, NULL, NULL);

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `alunos`
--
ALTER TABLE `alunos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `matricula` (`matricula`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Índices de tabela `disciplinas`
--
ALTER TABLE `disciplinas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nome` (`nome`);

--
-- Índices de tabela `notas`
--
ALTER TABLE `notas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `aluno_id` (`aluno_id`,`disciplina_id`),
  ADD KEY `disciplina_id` (`disciplina_id`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `alunos`
--
ALTER TABLE `alunos`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT de tabela `disciplinas`
--
ALTER TABLE `disciplinas`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10751;

--
-- AUTO_INCREMENT de tabela `notas`
--
ALTER TABLE `notas`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=78;

--
-- Restrições para tabelas despejadas
--

--
-- Restrições para tabelas `notas`
--
ALTER TABLE `notas`
  ADD CONSTRAINT `notas_ibfk_1` FOREIGN KEY (`aluno_id`) REFERENCES `alunos` (`id`),
  ADD CONSTRAINT `notas_ibfk_2` FOREIGN KEY (`disciplina_id`) REFERENCES `disciplinas` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
