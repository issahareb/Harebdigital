import type { Guide } from './types'

export default {
  slug: 'autonomer-ki-assistent',
  related: ['email-freigabe', 'unternehmen', 'selbst-hosten', 'openclaw-alternative'],
  sources: [
    { href: 'https://github.com/issahareb/Lukas_autonom#what-it-can-do', label: 'GitHub · L.U.K.A.S.' },
    { href: 'https://github.com/issahareb/Lukas_autonom#try-a-checkout', label: 'GitHub · Checkout' },
    { href: 'https://github.com/issahareb/Lukas_autonom/blob/main/artifacts/api-server/src/lib/policy.ts', label: 'GitHub · policy.ts' },
  ],
  content: {
    de: {
      label: 'Autonomer KI-Assistent',
      title: 'Autonomer KI-Assistent mit Freigaben | L.U.K.A.S.',
      description: 'Wie L.U.K.A.S. mehrere Angebote prüft, frühere Entscheidungen nutzt und vor einer Bestellung auf dich wartet. Mit einer Simulation zum Ausprobieren.',
      h1: 'Wie selbstständig arbeitet ein autonomer KI-Assistent?',
      intro: 'Du gibst Lukas ein Ziel und legst fest, was er selbst entscheiden darf. Bei einem Einkauf kann er Angebote prüfen, fehlende Angaben erkennen und eine Rückfrage vorbereiten. Ob er die Bestellung auslösen darf, ist eine eigene Entscheidung.',
      sections: [
        { heading: 'Ein Ziel für mehrere Agenten', text: 'Bitte Lukas, zwei Angebote einschließlich Versand zu vergleichen. Ein Agent kann die Preise aus den Dokumenten lesen, ein zweiter die Lieferbedingungen prüfen. Im Ergebnis sollte für jede Zahl die Quelle stehen. Fehlen die Versandkosten, bleibt der Gesamtpreis offen.' },
        { heading: 'Eine Entscheidung für den nächsten Auftrag', text: 'Lege für diese Bestellung 500 Euro als Obergrenze fest. Lukas kann diese Information in PostgreSQL speichern. Ändert sich die Grenze, korrigiere sie und frage beim nächsten Vergleich nach, mit welchem Betrag er rechnet. So erkennst du, ob er die aktuelle Vorgabe verwendet.' },
        { heading: 'Die Grenze selbst ausprobieren', text: 'In der lokalen Checkout-Demo kannst du eine fiktive Bestellung ablehnen. Prüfe, dass der Shop danach weiterhin null Bestellungen anzeigt. Wiederhole den Vorgang und gib ihn einmal frei. Im Protokoll sollte genau eine Bestellung stehen. Dafür brauchst du weder einen Modellschlüssel noch Zahlungsdaten.' },
        { heading: 'Wann sich der Aufwand lohnt', text: 'Wiederholen sich die Schritte, wechseln aber die Dokumente und Ausnahmen, kannst du mit Lukas einen ganzen Vorgang testen. Für eine unveränderliche Rechnung mit festen Eingabefeldern genügt oft eine Tabellenformel.' },
      ],
    },
    en: {
      label: 'Autonomous AI assistant',
      title: 'Autonomous AI assistant with approvals | L.U.K.A.S.',
      description: 'See how L.U.K.A.S. compares quotes, recalls earlier decisions and waits for approval before ordering. Try a simulated checkout with no payment details.',
      h1: 'What can an autonomous AI assistant decide?',
      intro: 'Give Lukas a goal and decide how far he can go on his own. For a purchase he can review quotes, spot missing details and draft a question for the supplier. Placing the order requires separate permission.',
      sections: [
        { heading: 'One goal, several agents', text: 'Ask Lukas to compare two quotes including delivery. One agent can read the prices in the documents while another checks delivery terms. Look for a source for each figure. If a supplier left out the shipping fee, the total should stay open.' },
        { heading: 'Carry a decision forward', text: 'Set a €500 ceiling for this purchase. Lukas can store it in PostgreSQL. If the limit changes, correct it and ask which figure he used in the next comparison. This gives you a quick way to check whether he applied the latest decision.' },
        { heading: 'Test the boundary', text: 'Decline a fictional order in the local checkout demo. Check that the shop still shows zero orders. Repeat the exercise and approve once. You should see exactly one order in the action log. You need neither a model key nor payment details.' },
        { heading: 'When is it worth setting up?', text: 'Try Lukas when the steps repeat but the documents and exceptions change. For arithmetic that always uses the same fields, a spreadsheet formula may be enough.' },
      ],
    },
    es: {
      label: 'Asistente autónomo de IA',
      title: 'Asistente autónomo de IA con autorizaciones | L.U.K.A.S.',
      description: 'Descubre cómo L.U.K.A.S. compara presupuestos, recuerda decisiones y espera tu autorización antes de hacer un pedido. Prueba una compra simulada.',
      h1: '¿Qué puede decidir un asistente autónomo de IA?',
      intro: 'Le das un objetivo a Lukas y defines hasta dónde puede llegar por su cuenta. Al preparar una compra puede revisar presupuestos, detectar datos pendientes y redactar una consulta. Para hacer el pedido necesita un permiso específico.',
      sections: [
        { heading: 'Un objetivo y varios agentes', text: 'Pide a Lukas que compare dos presupuestos con envío incluido. Un agente puede leer los precios en los documentos y otro comprobar los plazos de entrega. Verifica la fuente de cada cifra. Si falta el coste del envío, el total debe quedar pendiente.' },
        { heading: 'Recordar una decisión', text: 'Fija un límite de 500 euros para esta compra. Lukas puede guardarlo en PostgreSQL. Si cambia el límite, corrígelo y pregunta qué importe utilizó en la siguiente comparación. Así podrás comprobar si tuvo en cuenta la última decisión.' },
        { heading: 'Pon a prueba el límite', text: 'Rechaza un pedido ficticio en la demostración local de compra. Comprueba que la tienda sigue mostrando cero pedidos. Repite el proceso y autorízalo una vez. Debe aparecer un solo pedido en el registro. No necesitas una clave de modelo ni datos de pago.' },
        { heading: 'Cuándo merece la pena', text: 'Prueba Lukas cuando se repitan los pasos y cambien los documentos y las excepciones. Si siempre haces el mismo cálculo con campos fijos, puede bastar una fórmula en una hoja de cálculo.' },
      ],
    },
  },
} satisfies Guide
