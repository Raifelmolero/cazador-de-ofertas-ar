// «Conviene para…»: una frase corta por publicación (id de Mercado Libre) para el bloque de respuesta directa de las
// páginas de regalos caros. Solo usa lo que dice el título de la publicación (marca, memoria, almacenamiento, placa de
// video, juego incluido); no inventa especificaciones ni compara rendimiento. Es lo único editorial del bloque: el
// modelo, el precio y la fecha salen de los JSON de datos. Un id que no está acá se muestra sin la frase.
// Sin imports a propósito: los tests lo cargan con node.
export const PARA_QUIEN: Record<string, string> = {
  // Notebooks
  MLA52884644: 'el uso de todos los días',
  MLA75306829: 'el uso diario, con 16 GB de RAM y 512 GB de SSD',
  MLA1066172675: 'quien prefiere Apple (8 GB y 256 GB)',
  MLA1066172678: 'quien prefiere Apple, en color Índigo (8 GB y 256 GB)',
  MLA1066159867: 'quien quiere una MacBook Air con chip M5 y 512 GB',
  MLA58745767: 'quien quiere un 2 en 1 con lápiz incluido',
  MLA78830231: 'jugar, con placa RTX 4050 y 16 GB de RAM',
  MLA80705739: 'jugar, con placa RTX 5050 y 16 GB de RAM',
  MLA80818979: 'quien quiere un 2 en 1 con 24 GB de RAM y 1 TB',
  MLA63160585: 'jugar, con placa RTX 5060',
  MLA52362391: 'quien necesita mucha memoria y almacenamiento (32 GB y 1 TB), con placa RTX 5060',
  MLA69124900: 'estudiar o trabajar, con 16 GB de RAM y 512 GB de SSD',
  // Celulares
  MLA45515203: 'quien quiere un Samsung de gama alta con 512 GB',
  MLA81055912: 'quien prefiere un Motorola con 512 GB',
  MLA1055308917: 'quien prefiere iPhone (256 GB)',
  MLA3968836670: 'quien quiere un Samsung Galaxy S26 Ultra de 256 GB',
  // Consolas
  MLA80242025: 'quien quiere una Nintendo con Mario Kart World incluido',
  MLA49200061: 'quien prefiere elegir sus juegos (viene sin juego)',
  MLA63094251: 'quien prefiere PlayStation, con Astro Bot y Gran Turismo 7',
  // Otros regalos caros
  MLA70269412: 'el living (65 pulgadas, 4K QLED)',
  MLA54106888: 'quien quiere auriculares Apple',
  MLAU126361700: 'quien arma o repara en casa (2 baterías)',
}
