const MODULE_WIDTH = 320; // Aumentado para acomodar texto completo
const MODULE_HEIGHT = 100; // Aumentado para acomodar texto completo
const TOPIC_WIDTH = 200;
const TOPIC_HEIGHT = 50;
const HORIZONTAL_SPACING = 200; // Espaçamento horizontal entre módulos
const VERTICAL_SPACING = 250;   // Espaçamento vertical entre linhas
const MODULES_PER_LINE = 3;     // Máximo de módulos por linha

export function calculateLayoutPositions(modules) {
  if (!modules || !Array.isArray(modules) || modules.length === 0) return [];

  const PADDING = 100; // Margem interna de segurança
  const ROW_WIDTH = (MODULES_PER_LINE * MODULE_WIDTH) + ((MODULES_PER_LINE - 1) * HORIZONTAL_SPACING);

  return modules.map((module, index) => {
    const row = Math.floor(index / MODULES_PER_LINE);
    const col = index % MODULES_PER_LINE;
    const isLeftToRight = row % 2 === 0;

    let moduleX;
    if (isLeftToRight) {
      // Linha vai da esquerda para a direita
      moduleX = PADDING + col * (MODULE_WIDTH + HORIZONTAL_SPACING);
    } else {
      // Linha vai da direita para a esquerda
      moduleX = PADDING + (MODULES_PER_LINE - 1 - col) * (MODULE_WIDTH + HORIZONTAL_SPACING);
    }
    
    const moduleY = PADDING + row * VERTICAL_SPACING;

    // A lógica dos tópicos pode ser refinada depois, por enquanto mantemos uma base
    const positionedTopics = module.topics ? module.topics.map((topic, tIndex) => ({
      ...topic,
      x: moduleX + (MODULE_WIDTH / 2), // Centralizado com o módulo
      y: moduleY + MODULE_HEIGHT + 20 + tIndex * (TOPIC_HEIGHT + 15),
      width: TOPIC_WIDTH,
      height: TOPIC_HEIGHT,
    })) : [];

    return {
      ...module,
      x: moduleX,
      y: moduleY,
      width: MODULE_WIDTH,
      height: MODULE_HEIGHT,
      positionedTopics,
    };
  });
}