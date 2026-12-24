// Alimentación por perfil. Cada comida se puede marcar como hecha en el día.
window.GYM=window.GYM||{};
window.GYM.dieta={
thomas:{
 intro:'Comida normal de casa para subir de peso con músculo. Unas 3.100 kcal y 175 g de proteína al día.',
 chips:['~3.100 kcal','~175 g proteína','Subir 0,25-0,35 kg por semana'],
 comidas:[
  {k:'des',hora:'Desayuno',items:['3 huevos','1 arepa','1 tajada de queso','1 vaso de leche']},
  {k:'med',hora:'Media mañana',titulo:'Batido',items:['Leche','½ taza de avena','1 banano','1 cucharada de mantequilla de maní']},
  {k:'alm',hora:'Almuerzo',items:['1½ tazas de arroz','¾ taza de fríjoles o lentejas','~120 g de pollo','½ plátano maduro','Ensalada y aguacate']},
  {k:'pre',hora:'Antes del gym',items:['2 tajadas de pan con 1 cucharada de mantequilla de maní','2 huevos','1 fruta']},
  {k:'cre',hora:'Antes del gym',titulo:'Creatina',items:['Cre-Atomic HCl, la porción de la etiqueta','Sola en agua, no en el batido','Todos los días, también sin gym']},
  {k:'cen',hora:'Cena',items:['1 papa','1 taza de arroz','~120 g de carne o pollo','Verduras','½ cucharada de aceite']}
 ],
 reglas:['Pésate 2 veces por semana en la mañana, en ayunas.','Si en 2 semanas no subes, agrega 200-300 kcal: más arroz, otra cucharada de maní o un vaso más de leche.','Si subes más de 0,5 kg por semana, quita un poco de arroz en la cena.','Agua: 3 litros al día, más los días de gym.'],
 alertas:[]
},
camila:{
 intro:'Comer suficiente es lo que hace crecer el glúteo. Aquí no se cuentan calorías: la idea es proteína en cada comida y carbohidrato alrededor del entreno.',
 chips:['Proteína en cada comida','Sin suplementos','Sin dietas de restricción'],
 comidas:[
  {k:'des',hora:'Desayuno',items:['2 huevos','1 arepa con queso','1 vaso de leche o chocolate','1 fruta']},
  {k:'med',hora:'Media mañana',items:['Yogur','½ taza de avena o granola','Fruta']},
  {k:'alm',hora:'Almuerzo',items:['1 taza de arroz','½ taza de fríjoles o lentejas','Pollo o carne del tamaño de su palma','Plátano o papa','Ensalada y aguacate']},
  {k:'pre',hora:'Antes del gym',items:['1 pan o arepa con queso o mantequilla de maní','1 banano']},
  {k:'cen',hora:'Cena',items:['Proteína del tamaño de su palma','Arroz, papa o pasta','Verduras']}
 ],
 reglas:['Si tiene hambre, come más. Está creciendo y entrenando 4 días.','El abdomen se marca con la grasa de todo el cuerpo bajando con el tiempo. Comer menos no es el camino a su edad.','Agua: unos 2 litros al día, más los días de gym.','Para un plan exacto: nutricionista deportivo.'],
 alertas:['Cambios en el ciclo menstrual','Mareos o cansancio todo el tiempo','Pérdida de peso sin querer','Miedo o culpa por comer']
}
};
