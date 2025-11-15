import React, { useState } from 'react';
import { Film, Clapperboard, Home } from 'lucide-react'; 

const filmesData = {
  avatar: {
    nome: 'Avatar 3',
    descricao: 'A aguardada sequência que continuará a saga de Jake Sully e Ney\'tiri em Pandora, explorando novas regiões e culturas Na\'vi. Uma jornada visualmente deslumbrante.',
    categoria: 'Ficção Científica',
    ano: 2025,
  },
  guardians: {
    nome: 'Guardiões da Galáxia: Volume 4',
    descricao: 'O próximo capítulo da equipe mais improvável do universo, enfrentando ameaças cósmicas e descobrindo segredos sobre o passado de um dos membros. Muita ação e trilha sonora épica!',
    categoria: 'Aventura / Ação',
    ano: 2025,
  },
  mario: {
    nome: 'Super Mario Bros. O Filme 2',
    descricao: 'Mario e Luigi retornam para uma nova aventura no Reino dos Cogumelos, onde novos vilões e desafios testarão a coragem dos irmãos encanadores. Baseado no icônico jogo da Nintendo.',
    categoria: 'Animação / Família',
    ano: 2025,
  },
};
