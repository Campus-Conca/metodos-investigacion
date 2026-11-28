/* Métodos de investigación · PAS-UAQ · datos del curso
   Fuente única para la vista del estudiante, la sala del viernes, el tablero y «Mi clase».
   Se apoya en ESQUELETO v3 y EVALUACION v5. Si una unidad cambia algo, se cambia aquí y nada más. */
window.CURSO = (function () {
  // Criterios de Eduardo (insumo 87): su rúbrica de Cuadro_sintesis y los apartados de PROTOCOLO_INVESTIGACION, en «bien / aún no».
  const CRITERIOS = [
    ["Pregunta de investigación", "Es relevante, está situada en su contexto y se puede responder con trabajo de gabinete, campo o laboratorio."],
    ["Objetivos", "Están en infinitivo; el general se relaciona con el título y la pregunta, y los específicos son pasos concretos para llegar a él."],
    ["Antecedentes", "Al menos 15 fuentes contrastadas, bien citadas y en orden lógico; dicen qué se sabe en México y fuera, y cómo se relaciona con tu problema."],
    ["Justificación", "Dice por qué estudiar el problema, por su relevancia o por una brecha, y cómo tus objetivos lo resuelven."],
    ["Hipótesis (si aplica)", "Afirma una relación probable entre variables que se puede aceptar o rechazar."],
    ["Metodología", "Cada paso está ligado a un objetivo específico y cubre lugar, población, muestra, recursos, técnicas e instrumentos, y análisis."],
    ["Consideraciones éticas", "El inciso (f) completo para tu caso: riesgos, confidencialidad, consentimiento con su formato, permisos, conflicto de interés y residuos si aplican."],
    ["Cronograma y presupuesto", "En el formato «Cronograma y desglose», con pasos que corresponden a tu metodología."],
    ["Resumen", "En futuro y en 200 palabras: problema, objetivo, metodología e hipótesis o resultados esperados."],
    ["Resultados esperados y aplicaciones", "Qué conocimiento esperas generar y a quién le sirve, incluida la gente que participa."],
    ["Referencias", "En APA completo; todo lo citado está en la lista y todo lo listado está citado."],
    ["Redacción", "Sintaxis y ortografía correctas, lenguaje llano y transiciones que llevan de una idea a la otra."]
  ];

  // Entregas: cierran el domingo a las 23:59 de su semana; la devolución se ve el viernes siguiente, en clase.
  // auto: la autoevaluación antes de enviar (preguntas de Cuadro_sintesis y Eval_PROTOCOLO de Eduardo).
  const ENTREGAS = [
    { n: 1, sem: 3, nombre: "Pregunta y objetivo general", cierra: "2027-01-31", devolucion: 4, criterios: [1],
      pide: "El arranque de tu protocolo: título, tipo de investigación, pregunta y objetivo general.",
      campos: [
        ["Título", "Lo que vas a estudiar, dónde y con quién."],
        ["Tipo de investigación", "Básica o aplicada, y en una línea por qué."],
        ["Pregunta de investigación", "Una sola oración que se pueda responder con trabajo de gabinete, campo o laboratorio."],
        ["Objetivo general", "En infinitivo, y que responda a tu pregunta."]
      ],
      auto: ["¿Se entiende cuál es el problema que vas a estudiar?", "¿Tu objetivo general es claro?"],
      asi: ["¿Cómo afecta el agua a la agricultura?", "¿Cómo cambia la producción de leche de 12 vacas en Jalpan al agregar follaje de guácima 8 semanas en secas?"] },
    { n: 2, sem: 6, nombre: "Antecedentes y justificación", cierra: "2027-02-21", devolucion: 7, criterios: [3, 4, 11],
      pide: "Lo que ya se sabe de tu problema y por qué vale la pena estudiarlo, con cada fuente verificada.",
      campos: [
        ["Antecedentes", "Al menos 15 fuentes, de lo general a lo particular, sin repetir temas. Di qué se sabe en México y fuera, y define los términos técnicos."],
        ["Justificación", "Por qué estudiar el problema, por su relevancia o por una brecha, y cómo tus objetivos lo resuelven."],
        ["Referencias", "En APA, solo las que verificaste."]
      ],
      auto: ["¿Los antecedentes se relacionan con tu tema?", "¿Los temas siguen un orden lógico y no se repiten?", "¿Dices qué se sabe en México y fuera?", "¿Queda claro por qué estudiar el problema?", "¿Todo lo citado está en la lista y todo lo listado está citado?"],
      asi: ["Según estudios, el agua es importante para la agricultura.", "Carbajal (2019) describe a 28 productores del valle; no reporta cuánto deja cada parcela al año. Verifiqué la cita en el documento original."] },
    { n: 3, sem: 8, nombre: "Objetivos, hipótesis y resumen", cierra: "2027-03-07", devolucion: 9, criterios: [2, 5, 9],
      pide: "Tus objetivos, tus hipótesis (si tu estudio la pide) y tu resumen, más una línea por cada apartado que todavía falta. Esas líneas son una primera mirada: no se califican todavía.",
      campos: [
        ["Objetivos", "El general y los específicos, en infinitivo. Cada específico es un paso hacia el general."],
        ["Hipótesis", "Si tu estudio la pide. Puede ser más de una. Si no la pide, di por qué."],
        ["Resumen", "En futuro y en 200 palabras. Empieza por el problema (una o dos oraciones), sigue con el objetivo, la metodología y la hipótesis o los resultados esperados (una oración cada uno)."],
        ["Lo que falta", "Una línea por apartado: metodología, ética, cronograma y presupuesto, resultados esperados."]
      ],
      auto: ["¿Tus objetivos son claros?", "¿Se ve cómo tus objetivos resuelven el problema?", "¿Tu resumen está en futuro y cabe en 200 palabras?"],
      asi: ["Se estudió el uso del agua en Concá y se encontró que es importante.", "Este proyecto estimará cuánto deja al año una hectárea de riego en el valle de Concá. Se entrevistará a 8 productores y se compararán sus cuentas con las de parcelas de temporal."] },
    { n: 4, sem: 10, nombre: "Metodología", cierra: "2027-03-21", devolucion: 11, criterios: [6],
      pide: "Cómo vas a cumplir cada objetivo, escrito para que otra persona lo ejecute. Un párrafo inicial que diga cómo se organiza el apartado y luego un párrafo por paso.",
      campos: [
        ["Párrafo inicial", "Cómo se organiza tu metodología, en tres o cuatro líneas."],
        ["Incisos (a) a (e)", "Lugar y condiciones, población, tamaño y tipo de muestra, recursos, técnicas e instrumentos. Cada paso ligado a un objetivo específico."],
        ["Inciso (g)", "Qué harás con los datos para responder cada objetivo."],
        ["Lo que cambiaste por el peldaño 2", "Qué no pudo ejecutar tu pareja y cómo lo resolviste."]
      ],
      auto: ["¿Tu metodología dice qué harás para cumplir cada objetivo específico?", "¿Definiste los términos técnicos que usas?"],
      asi: ["Se aplicará una encuesta a productores.", "Para el objetivo específico 2: en cada parcela, preguntar al responsable la superficie sembrada en el ciclo primavera-verano 2026 y anotarla en hectáreas con un decimal."] },
    { n: 5, sem: 13, nombre: "Ética, cronograma y presupuesto", cierra: "2027-04-25", devolucion: 14, criterios: [7, 8],
      pide: "El inciso (f) completo para tu caso y tu «Cronograma y desglose».",
      campos: [
        ["Consideraciones éticas", "Riesgos, confidencialidad, consentimiento con su formato, permisos de la autoridad formal o de la comunidad, conflicto de interés y residuos. Di cuáles aplican y cómo los resuelves."],
        ["Cronograma y presupuesto", "Liga a tu archivo en el formato «Cronograma y desglose». Cada paso de tu metodología tiene su fila."]
      ],
      auto: ["¿Tu metodología es posible en lo técnico, en lo operativo y en lo económico?", "¿Cada paso de tu metodología aparece en el cronograma?"],
      asi: ["Se pedirá consentimiento a los participantes.", "Consentimiento: formato de una hoja que se lee en voz alta, con firma o huella y una copia para quien participa. Permiso: la asamblea ejidal del 7 de febrero."] },
    { n: 6, sem: 15, nombre: "Protocolo completo", cierra: "2027-05-09", devolucion: 16, criterios: [10, 12],
      pide: "Tus resultados esperados y el protocolo completo, con la tabla de respuesta a revisores y lo que te quedó en «aún no».",
      campos: [
        ["Resultados esperados y aplicaciones", "Qué conocimiento esperas generar y a quién le sirve, incluida la gente que participa."],
        ["Protocolo completo", "Liga a tu documento con todos los apartados."],
        ["Tabla de respuesta a revisores", "Por cada comentario: qué te dijeron, qué cambiaste y dónde. Si no cambiaste algo, por qué."]
      ],
      auto: ["Léelo en voz alta: ¿es claro, preciso, lógico y exacto?", "¿Integraste la tabla de respuesta a revisores?", "¿Todo lo citado está en la lista y todo lo listado está citado?"],
      asi: ["Se compartirán los resultados.", "Una estimación de lo que deja una hectárea de riego y una de temporal en Concá, útil para la discusión sobre la presa. Se devuelve en junio de 2027 en la casa ejidal, con una hoja impresa para cada participante."] }
  ];

  // Semanas: fecha del jueves, pregunta, jueves, viernes y lo único de fuera de clase.
  const S = [
    [0, "2027-01-11", null, "", "", "Leer la promesa, votar el trato y escribir «¿qué es investigar?»"],
    [1, "2027-01-14", "¿Cuánto vale una hectárea de riego, y para quién?", "Hectárea, predicción sellada, el trato y qué se lleva la universidad", "Cómo aprendiste a escribir y dos pomodoros sin IA", ""],
    [2, "2027-01-21", "¿Qué hace que un protocolo se pueda ejecutar?", "Autopsia del protocolo modelo; la ficha de la Entrega 1 se arma con el grupo", "Técnica: lenguaje llano", "inv"],
    [3, "2027-01-28", "¿Mi pregunta suena igual en la cabeza de un productor?", "Guardián de la puerta y consentimiento en voz alta; FINER y PICO con tu pregunta", "Escritura libre hacia la Entrega 1", "E1"],
    [4, "2027-02-04", "¿A quién le preguntamos, y a cuántos?", "Entrevistas cognitivas en parejas; ¿a quién y a cuántos?", "Devolución de la E1 y peldaño 1", "inv"],
    [5, "2027-02-11", "¿Qué se aprende en campo que no se aprende en el aula?", "Campo 1 y bitácora de tres colores", "Técnica: paráfrasis y citas verificadas", "inv"],
    [6, "2027-02-18", "¿Qué hacemos cuando los datos no cuadran?", "Campo 2 y la fuente que se contradice; tabla de antecedentes", "Referencias fantasma; desde hoy, en el segundo bloque la IA puede criticar tu texto", "E2"],
    [7, "2027-02-25", "¿Qué trajimos del campo?", "Cierre del campo y de la unidad: ¿y qué?", "Devolución de la E2. Técnica: contrato viejo-nuevo", ""],
    [8, "2027-03-04", "¿Qué borramos cuando limpiamos la base?", "Captura, libro de códigos y anonimización; tu protocolo frente a los 12 criterios", "Dos bloques de escritura hacia la Entrega 3. En el primero, sin IA. En el segundo puedes pedirle a la IA que critique lo que escribiste; lo que te proponga, lo decides tú.", "E3"],
    [9, "2027-03-11", "¿Se cumplió lo que predijimos?", "Se abre el sobre de la semana 1 y se busca el caso negativo", "Hoy vuelve tu Entrega 3: primero un ejemplo fuerte, luego tu devolución. Técnica: un método que otro pueda ejecutar", "inv"],
    [10, "2027-03-18", "¿Qué cambió desde la ronda anterior?", "Telaraña; peldaño 2: tu pareja ejecuta en seco tu método", "Un ejercicio corto de metodología y dos bloques para corregir lo que dejó el peldaño. Primer bloque sin IA; en el segundo puedes pedirle a la IA que critique lo que escribiste.", "E4"],
    [11, "2027-04-08", "¿Qué es un hallazgo y qué es una opinión?", "Noche de fracasos y matriz argumento-evidencia; plan de análisis con datos simulados", "Devolución de la E4. Técnica: respuesta a revisores", "inv"],
    [12, "2027-04-15", "¿Le hablamos igual al productor, al heredero y al cabildo?", "Redacción del informe por secciones; la confidencialidad del inciso (f) para tu protocolo", "Escritura: informe o protocolo", "inv"],
    [13, "2027-04-22", "¿Cómo se presenta una brecha incómoda?", "La renta frente al precio del lote; simulación del trámite ante el comité", "Escritura hacia la Entrega 5", "E5"],
    [14, "2027-04-29", "¿Qué devolvemos y en qué formato?", "Materiales de devolución por público; revisión cruzada del trámite", "Devolución de la E5. Técnica: resumen no técnico", "inv"],
    [15, "2027-05-06", "¿Qué nos dijeron cuando les devolvimos?", "Devolución comunitaria con productores", "Escritura hacia la Entrega 6", "E6"],
    [16, "2027-05-13", "¿Qué cambia el informe después de escuchar?", "Retiro de escritura, jueves y viernes", "Retiro. Se congela el protocolo", ""],
    [17, "2027-05-20", "¿Aceptarías este protocolo «en principio»?", "Ponencia del proyecto modelo; peldaño 3, revisión como comité", "«¿Qué es investigar?», reescrito", "inv"],
    [18, "2027-05-27", "¿Qué te llevas del oficio?", "Entrega del informe y telaraña final", "Carta de proceso y conferencia de cierre", "ultimo"]
  ];

  // Aula invertida: ocho piezas, formato que alterna, dos mecanismos.
  const INVERTIDA = {
    2: ["cómic", "Cómo se equivoca la ciencia", "una frase", "Si fueras ayudante de Semmelweis, ¿qué le pedirías que escribiera para convencer a sus colegas? Una oración."],
    4: ["pódcast", "Antes de tocar la puerta", "una frase", "En una frase: ¿a quién le pedirías permiso primero en Concá, y por qué?"],
    5: ["cómic", "Antes de ir al campo", "una frase", "Si fueras Ana, ¿qué le preguntarías al heredero? Una oración."],
    9: ["presentación", "Neptuno, Vulcano y nuestro sobre", "predicción anónima", "Antes de abrir el sobre: de cada $100, ¿cuánto crees que se quedó en el valle?"],
    11: ["cómic", "¿Hallazgo u opinión?", "una frase", "Escribe una frase que suene a dato sin serlo."],
    12: ["pódcast", "Hablarle a tres públicos", "una frase", "En una frase: ¿qué le dirías al cabildo que no le dirías al productor?"],
    14: ["presentación", "Un hallazgo, varios productos", "una frase", "En una frase: ¿qué formato le sirve a quien participó en tu protocolo?"],
    17: ["presentación", "Cómo revisa un comité", "predicción anónima", "¿Qué crees que el comité le va a pedir primero al protocolo del grupo?"]
  };

  // Una pregunta de Brookfield que rota en el cierre del viernes.
  const BROOK = ["¿En qué momento de esta semana estuviste más metido?", "¿En qué momento te sentiste más perdido?", "¿Qué te sorprendió esta semana?"];

  const unidad = s => (s <= 7 ? 1 : s <= 10 ? 2 : 3);
  const UNIDADES = { 1: "Preguntar y salir al campo", 2: "Análisis", 3: "Informe y devolución" };
  const MESES = ["ene", "feb", "mar", "abr", "may", "jun"];
  const fecha = iso => { const [y, m, d] = iso.split("-").map(Number); return d + " " + MESES[m - 1]; };
  const masDias = (iso, n) => { const t = new Date(iso + "T12:00:00"); t.setDate(t.getDate() + n); return t.toISOString().slice(0, 10); };

  const SEMANAS = S.map(([n, jue, q, j, v, fuera]) => {
    const e = /^E(\d)$/.exec(fuera);
    return {
      n, jueves: jue, viernes: n ? masDias(jue, 1) : null, pregunta: q, enJueves: j, enViernes: v,
      unidad: unidad(n), invertida: INVERTIDA[n] || null, entrega: e ? +e[1] : null, ultimoReintento: fuera === "ultimo" ? "2027-05-26" : null,
      conferencia: [5, 6, 11, 12, 18].includes(n), retiro: n === 16, peldano: { 4: 1, 10: 2, 17: 3 }[n] || null,
      etiqueta: n ? "Jueves " + fecha(jue) + " y viernes " + fecha(masDias(jue, 1)) : "11 al 13 de enero"
    };
  });

  const PACTO5 = [
    "Aquí no hay números durante el semestre: cada parte de tu protocolo recibe «bien» o «aún no».",
    "Lo que está «aún no» se corrige y vuelve; cuenta tu última versión.",
    "Si completas el suelo, apruebas. El suelo es: tus seis entregas, los tres peldaños, las tres conferencias, tu parte del trabajo de campo y la carta de proceso.",
    "Desde hoy sabes qué evidencia corresponde a cada calificación: aquí está el mapa del número.",
    "Tienes dos prórrogas de 72 horas, sin dar explicaciones."
  ];
  const MAPA_NUMERO = [
    ["10", "Suelo completo. Los 12 criterios en «bien» en la versión congelada (el 5 solo si tu estudio lleva hipótesis). Respuestas a revisores que muestran uso real de la devolución. Tu meta de habilidad con su evidencia."],
    ["9", "Suelo completo. Diez u once criterios en «bien», incluidos la pregunta (1), la metodología (6) y la ética (7)."],
    ["8", "Suelo completo. La pregunta, la metodología o la ética siguen en «aún no», o las respuestas a revisores solo describen cambios sin explicarlos."],
    ["6 a 7", "Suelo completo con varias entregas que nunca salieron de su primera versión."],
    ["No acreditado", "Suelo incompleto. Hay una segunda vuelta en el periodo de exámenes para completarlo."]
  ];
  const HABILIDADES = ["Preguntar bien", "Pedir permiso y escuchar", "Escribir para que otro ejecute", "Verificar", "Contar a quien le importa"];
  const NIVELES = ["Todavía no", "La entiendo pero no la he hecho", "Con un ejemplo al lado", "Por mi cuenta"];

  // Bloques del viernes: semanas 1 a 4, pomodoros de 25; desde la 5, 44, 10 y 26.
  function bloques(sem) {
    if (sem <= 4) return [["Bloque 1", 25, "sin"], ["Pausa", 5, null], ["Bloque 2", 25, "sin"]];
    return [["Bloque 1", 44, "sin"], ["Pausa", 10, null], ["Bloque 2", sem === 7 ? 23 : 26, sem >= 6 ? "critica" : "sin"]]; // S7: devolución más técnica
  }

  return { CRITERIOS, ENTREGAS, SEMANAS, PACTO5, MAPA_NUMERO, HABILIDADES, NIVELES, BROOK, UNIDADES, fecha, masDias, bloques,
    semanaDeFecha(iso) { let s = 0; for (const w of SEMANAS) if (w.n && iso >= masDias(w.jueves, -3)) s = w.n; return s; } };
})();
