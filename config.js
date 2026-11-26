/* =========================================================
   CONFIGURAÇÃO DA PÁGINA A FÓRMULA
   Edite só este arquivo. Não precisa mexer no index.html.
   ========================================================= */
window.CONFIG = {

  // 1) Código do player do VTurb.
  //    No VTurb: abra o vídeo > "Código de incorporação" (ou "Embed") > copie TUDO
  //    e cole entre as duas crases ` ` abaixo, no lugar de COLE_AQUI.
  //    Enquanto estiver vazio, a página aparece inteira, sem vídeo.
  vturb: `COLE_AQUI`,

  // 2) Em que segundo da aula a oferta (preço e botões) aparece.
  //    682 = 11min22s, quando a Dra. fala "12 vezes de R$ 29,89".
  segundosParaOferta: 682

};

// (não mexer) ignora o texto de exemplo
if (window.CONFIG.vturb.trim() === "COLE_AQUI") window.CONFIG.vturb = "";
