export const questions = [["Procesos manuales", "¿Qué tan identificadas están las tareas manuales repetitivas?", ["No tenemos un inventario", "Reconocemos algunas tareas", "Tenemos procesos documentados", "Medimos esfuerzo y prioridades"]], ["Datos", "¿Cómo está la información que necesitaría una solución de IA?", ["Dispersa y sin revisar", "Disponible, con inconsistencias", "Organizada y con responsables", "Con controles de calidad y acceso"]], ["Integración", "¿Cómo se conectan los sistemas de tu empresa?", ["Transferimos datos manualmente", "Algunas conexiones puntuales", "Integraciones documentadas", "Integraciones supervisadas"]], ["Automatización", "¿Qué nivel de automatización existe?", ["No hemos empezado", "Tenemos pruebas aisladas", "Varios procesos en operación", "Medimos y mejoramos los procesos"]], ["Adopción de IA", "¿Cómo utiliza IA tu organización?", ["No hay iniciativas definidas", "Exploraciones individuales", "Pilotos con responsables", "Uso evaluado y supervisado"]], ["Gobierno", "¿Cómo gestionan permisos, privacidad y revisión humana?", ["Sin criterios acordados", "Criterios informales", "Políticas y responsables definidos", "Controles revisados periódicamente"]], ["Objetivos", "¿Cómo evaluarían una iniciativa tecnológica?", ["Objetivos aún no definidos", "Beneficios generales esperados", "Indicadores y responsables acordados", "Línea base y seguimiento periódico"]]];

// Scoring is a transparent, unvalidated orientation model, not a professional diagnosis.
export function assess(answers) {
  if (!Array.isArray(answers) || answers.length !== questions.length || answers.some(v => !Number.isInteger(v) || v < 0 || v > 3)) throw new RangeError('Completa las siete respuestas.');
  const score = answers.reduce((sum, value) => sum + value, 0);
  const level = score <= 7 ? 'Exploración' : score <= 14 ? 'En desarrollo' : 'Base estructurada';
  const priorities = answers.map((value, i) => ({ value, area: questions[i][0] })).filter(x => x.value < 2).map(x => x.area);
  const recommendations = [];
  if (answers[0] < 2 || answers[6] < 2) recommendations.push('Consultoría estratégica');
  if (answers[1] < 2 || answers[2] < 2 || answers[3] < 2) recommendations.push('Implementación tecnológica');
  if (answers[4] < 2 || answers[5] < 2) recommendations.push('Asesoría empresarial en IA');
  if (!recommendations.length) recommendations.push('Soporte y mantenimiento', 'Asesoría empresarial en IA');
  return { score, level, priorities, recommendations };
}

export function estimate({ workers, hours, cost, reduction }) {
  if (![workers, hours, cost, reduction].every(Number.isFinite) || !Number.isInteger(workers) || workers < 1 || workers > 100000 || hours < 0 || hours > 168 || cost < 0 || cost > 1000000 || reduction < 0 || reduction > 100) throw new RangeError('Revisa los límites de cada campo.');
  const monthlyHours = workers * hours * (52 / 12) * reduction / 100;
  const monthlyValue = monthlyHours * cost;
  return { monthlyHours, monthlyValue, annualValue: monthlyValue * 12 };
}
