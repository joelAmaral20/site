// seleciona todas as classes com o nome cards
const columns = document.querySelectorAll(".cards");

columns.forEach(column => {
  new Sortable(column, {
    group: "kanban", // permite mover entre colunas
    animation: 150,  // suaviza o movimento
    ghostClass: "dragging", // classe aplicada enquanto arrasta
    dragClass: "card-drag", // classe aplicada ao item em movimento
    fallbackOnBody: true, // melhora a posição do card no mobile
  swapThreshold: 0.65,  // torna o drop mais preciso no toque
  });
});