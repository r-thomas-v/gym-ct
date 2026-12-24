// Rutinas por perfil. Para un cliente nuevo: copiar un perfil y cambiar los datos.
// X(nombre, imagen, repeticiones, método, series)  ·  método: '' | 'AL MACHO' | 'DROP'
window.GYM=window.GYM||{};
(()=>{
const X=(name,img,reps,meth,s)=>({name,img,reps,meth,s});
window.GYM.perfiles={
thomas:{nombre:'Thomas',goal:'Objetivo tipo David Laid: espalda ancha, pecho lleno, hombro redondo y brazo grande, con pierna completa. Volumen alto: 12 a 16 series por músculo a la semana.',
days:[
{k:'t1',short:'Martes',title:'Torso A · pecho y espalda',note:'Unos 70 min. Pesados a 1-2 repeticiones del fallo, 2-3 min de descanso.',items:[
 [X('Press inclinado con mancuernas','incline_dumbbell_press','6-8','',4)],
 [X('Dominadas (con lastre si puedes)','pullups','6-8','',4)],
 [X('Press plano con barra','barbell_bench_press___medium_grip','6-8')],
 [X('Remo con pecho apoyado','dumbbell_incline_row','8-10')],
 [X('Elevaciones laterales en polea','cable_seated_lateral_raise','12-15','',4),X('Face pull','face_pull','12-15')],
 [X('Curl inclinado con mancuernas','incline_dumbbell_curl','8-12','AL MACHO'),X('Extensión de tríceps sobre la cabeza','triceps_overhead_extension_with_rope','10-12','AL MACHO')]]},
{k:'t2',short:'Miércoles',title:'Pierna A · cuádriceps + brazo',note:'Unos 75 min.',items:[
 [X('Sentadilla con barra','barbell_squat','6-8','',4)],
 [X('Prensa','prensa_real','10-12')],
 [X('Peso muerto rumano','romanian_deadlift','8-10')],
 [X('Extensión de cuádriceps (espaldar reclinado)','leg_extensions','12-15','AL MACHO')],
 [X('Curl femoral sentado','seated_leg_curl','10-12')],
 [X('Elevación de talones de pie','standing_calf_raises','10-15','',4)],
 [X('Curl con barra','barbell_curl','8-10'),X('Rompecráneos con barra Z','ez_bar_skullcrusher','8-10')],
 [X('Elevación de piernas colgado','hanging_leg_raise','10-15')]]},
{k:'t3',short:'Jueves',title:'Torso B · hombro, espalda ancha y brazo',note:'Unos 70 min.',items:[
 [X('Press militar sentado con mancuernas','dumbbell_shoulder_press','6-8','',4)],
 [X('Jalón al pecho agarre ancho','wide_grip_lat_pulldown','8-10','',4)],
 [X('Aperturas en polea','cable_crossover','12-15','AL MACHO')],
 [X('Remo unilateral con mancuerna','one_arm_dumbbell_row','8-10 por brazo')],
 [X('Elevaciones laterales con mancuerna','side_lateral_raise','12-20','DROP'),X('Pájaros en máquina (deltoide posterior)','reverse_machine_flyes','12-15')],
 [X('Curl martillo','hammer_curls','10-12'),X('Fondos','dips___chest_version','8-12')]]},
{k:'t4',short:'Viernes',title:'Pierna B · cadera e isquios + brazo',note:'Unos 75 min.',items:[
 [X('Peso muerto con barra hexagonal','trap_bar_deadlift','5-6')],
 [X('Sentadilla búlgara','split_squat_with_dumbbells','8-10 por pierna')],
 [X('Hip thrust con barra','barbell_hip_thrust','8-10')],
 [X('Curl femoral sentado','seated_leg_curl','10-12','AL MACHO')],
 [X('Extensión de cuádriceps','leg_extensions','12-15','',2)],
 [X('Elevación de talones sentado','seated_calf_raise','12-15')],
 [X('Curl predicador','preacher_curl','10-12'),X('Extensión de tríceps con cuerda','triceps_pushdown___rope_attachment','10-12')],
 [X('Rueda abdominal','ab_roller','8-12')]]}
]},
camila:{nombre:'Camila',goal:'Objetivo: glúteo grande y redondo con énfasis en glúteo alto, pierna fuerte, espalda formada y abdomen marcado. Volumen alto en glúteo (3 días a la semana) y espalda 2 veces. Comer suficiente es parte del plan.',
days:[
{k:'c1',short:'Martes',title:'Glúteo + isquios',note:'Unos 60 min. Pesados a 1-2 repeticiones del fallo, 2-3 min de descanso.',items:[
 [X('Hip thrust con barra (pausa 1 s arriba)','barbell_hip_thrust','8-10','',4)],
 [X('Peso muerto rumano','romanian_deadlift','8-10','',4)],
 [X('Abducción en máquina (inclinada adelante)','thigh_abductor','15-20','AL MACHO'),X('Patada de glúteo en polea','one_legged_cable_kickback','12-15 por pierna')],
 [X('Curl femoral sentado','seated_leg_curl','10-12','AL MACHO')],
 [X('Crunch en polea','cable_crunch','12-15')]]},
{k:'c2',short:'Miércoles',title:'Espalda + hombro + abdomen',note:'Unos 55 min. Espalda y hombro ayudan a que la cintura se vea más fina.',items:[
 [X('Jalón al pecho agarre ancho','wide_grip_lat_pulldown','8-12','',4)],
 [X('Remo en polea sentado','seated_cable_rows','10-12')],
 [X('Remo con pecho apoyado','dumbbell_incline_row','10-12')],
 [X('Elevaciones laterales','side_lateral_raise','12-15','DROP'),X('Face pull','face_pull','12-15')],
 [X('Elevación de piernas colgada','hanging_leg_raise','10-12'),X('Plancha','plank','30-45 s')]]},
{k:'c3',short:'Jueves',title:'Cuádriceps + glúteo',note:'Unos 60 min.',items:[
 [X('Sentadilla con barra o goblet','goblet_squat','8-10','',4)],
 [X('Sentadilla búlgara (torso inclinado)','split_squat_with_dumbbells','10-12 por pierna')],
 [X('Prensa pies altos y abiertos','prensa_real','10-12'),X('Extensión de cuádriceps (espaldar reclinado)','leg_extensions','12-15','AL MACHO')],
 [X('Abducción en máquina (sentada derecha)','thigh_abductor','15-20')],
 [X('Rueda abdominal','ab_roller','8-10')]]},
{k:'c4',short:'Viernes',title:'Glúteo alto + espalda',note:'Unos 60 min.',items:[
 [X('Hip thrust con pausa 2 s','barbell_hip_thrust','12-15','AL MACHO')],
 [X('Step-up a cajón alto','dumbbell_step_ups','10 por pierna')],
 [X('Hiperextensión enfoque glúteo','hyperextensions_back_extensions','12-15'),X('Abducción en máquina','thigh_abductor','15-20','DROP')],
 [X('Jalón agarre neutro','v_bar_pulldown','10-12'),X('Remo unilateral con mancuerna','one_arm_dumbbell_row','10-12 por brazo')],
 [X('Dead bug','dead_bug','10 por lado')]]}
]}};
})();
