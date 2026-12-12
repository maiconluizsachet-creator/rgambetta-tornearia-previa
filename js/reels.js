/* Reels de trabalho do Instagram @rgambettatornearia (coletados em 2026-12-12).
   Para incluir um vídeo novo: adicione uma linha aqui e a capa em assets/reels/<codigo>.jpg
   (capa pública: https://www.instagram.com/p/<codigo>/media/?size=m). */
window.RG_REELS = [
  ['Dd9viXWo-mH', 'Fabricação', 'Cremalheira: precisão no passo dos dentes', 30],
  ['DdWFv2kRaGo', 'Projeto', 'Melhoria em máquina de frascos conta-gotas', 32],
  ['Dc6oxcFobOW', 'Fabricação', 'Pinhão helicoidal para redutor SEW', 22],
  ['DaqfXmaohWn', 'Fabricação', 'Engrenagem do avental de torno Eurostec', 21],
  ['DZnXqpoONqS', 'Fabricação', 'Coroa de bronze para redutor de velocidade', 35],
  ['DZLG5dvIzcH', 'Oficina', 'Chegou a fresadora universal de grande porte', 35],
  ['DYUVDGKuMr_', 'Linha pesada', 'Cremalheira módulo 6 para munck', 86],
  ['DXXiIp4iA67', 'Linha pesada', 'Engrenagem tripla ASA 80 Z10 para Bobcat', 70],
  ['DWRqEGpDmE-', 'Agrícola', 'Rosca para rachador de lenha', 37],
  ['DWFWqFmiEuO', 'Indústria', 'Caixa de transmissão para extrusora de ração', 56],
  ['DV1aBsLDhn9', 'Fabricação', 'Engrenagem DP8 de alto padrão', 49],
  ['DVRTfk-jkBi', 'Entregue', 'Conjunto coroa e pinhão helicoidal', 43],
  ['DUtb5b6kse7', 'Oficina', 'Usinagem de qualidade em Cascavel', 16],
  ['DUqlaDVjoUQ', 'Manutenção', 'Engrenagem do volante de guilhotina', 67],
  ['DUoBGlYDlyp', 'Agrícola', 'Engrenagens na agricultura de precisão', 81],
  ['DUnjm7AjnUz', 'Dica técnica', 'O barato que sai caro na engrenagem', 17],
  ['DUlmvM_jg1Z', 'Dica técnica', 'Engrenagem bem feita trabalha em silêncio', 8],
  ['DT3qm6dDjf1', 'Oficina', 'Fabricação sob medida, peça por peça', 25],
  ['DTyWhMQkgkn', 'Agrícola', 'Engrenagem giro cano da forrageira Claas', 27],
  ['DTgALmKjs7e', 'Projeto', 'Do desenho do cliente à peça pronta', 52],
  ['DTdzI_JEqhx', 'Fabricação', 'Engrenagem DP16 feita a partir da amostra', 65],
  ['DTQkMu_jn0Q', 'Linha pesada', 'Tampa do porta-filtro do caminhão Volvo', 22],
  ['DTQiJJEDmPm', 'Dica técnica', 'Fazer certo para evitar retrabalho', 23],
  ['DTQAJ0MDrOL', 'Oficina', 'Qualidade se mede nos detalhes', 25],
  ['DSxM5T-Dlom', 'Indústria', 'Engrenagens e roldanas de ponte rolante', 53],
  ['DSqLSMLksVd', 'Projeto', 'A peça que não existia no mercado', 25],
  ['DSi8KurjoMn', 'Bastidores', 'Viciado em pegar serviço', 75],
  ['DRxR-k4DijH', 'Agrícola', 'Cano da forrageira Claas voltou a girar', 88],
  ['DRlBnoBDpGg', 'Manutenção', 'Cremalheira gasta trocada por nova', 89],
  ['DQ7WX14EoT8', 'Agrícola', 'Semi eixo Claas após tratamento térmico', 37],
  ['DQ4rNUAjp88', 'Dica técnica', 'Recuperar ou fazer nova?', 8],
  ['DQsNc_8Ev1Y', 'Fabricação', 'Coroa de bronze SAE 68C para guincho', 97],
  ['DQnSoyHDpdg', 'Oficina', 'Mais de 20 anos de soluções sob medida', 4],
  ['DQUqAd4juwS', 'Usinagem', 'Canal de lubrificação em câmbio Subaru', 91],
  ['DQM5OMgDksc', 'Fabricação', 'Semi eixo estriado para gaiola cross', 29],
  ['DPo1RqUDgLU', 'Fabricação', 'Engrenagens feitas para durar', 97]
].map(([code, cat, title, dur]) => ({ code, cat, title, dur }));

/* Peças em destaque (carrossel 3D): capa grande em assets/reels-l/ */
window.RG_DESTAQUES = [
  ['DYUVDGKuMr_', 'Cremalheira módulo 6', 'Linha pesada · munck', 'Divisor linear'],
  ['DZnXqpoONqS', 'Coroa de bronze', 'Redutor de velocidade', 'Bronze'],
  ['DXXiIp4iA67', 'Engrenagem tripla ASA 80', 'Tração de Bobcat', 'Z10'],
  ['Dc6oxcFobOW', 'Pinhão helicoidal', 'Redutor SEW', 'Helicoidal'],
  ['DQsNc_8Ev1Y', 'Coroa SAE 68C', 'Guincho', 'Bronze SAE 68C'],
  ['DTyWhMQkgkn', 'Engrenagem giro cano', 'Forrageira Claas', 'Agrícola'],
  ['DWFWqFmiEuO', 'Caixa de transmissão', 'Extrusora de ração', 'Carga contínua'],
  ['DUqlaDVjoUQ', 'Engrenagem volante', 'Guilhotina', 'Recuperação'],
  ['DSxM5T-Dlom', 'Engrenagens e roldanas', 'Ponte rolante', 'Conjunto'],
  ['DWRqEGpDmE-', 'Rosca transportadora', 'Rachador de lenha', 'Alto esforço'],
  ['DVRTfk-jkBi', 'Coroa e pinhão', 'Redutor helicoidal', 'Conjunto'],
  ['DQM5OMgDksc', 'Semi eixo estriado', 'Gaiola cross', 'Estriado']
].map(([code, title, app, spec]) => ({ code, title, app, spec }));
