import type { Guide } from './types'

export default {
  slug: 'email-freigabe',
  related: ['n8n', 'ki-telefonassistent-handwerk', 'unternehmen', 'agentenvergleich'],
  sources: [
    { href: 'https://github.com/issahareb/Lukas_autonom/tree/1e582273c5ccbca5b97354750c80f073edc65507/examples/phone-approval', label: 'GitHub · L.U.K.A.S. · Callback & approval examples · DE / EN' },
    { href: 'https://github.com/issahareb/Lukas_autonom/blob/1e582273c5ccbca5b97354750c80f073edc65507/artifacts/api-server/src/routes/approvals.ts', label: 'GitHub · approvals.ts' },
    { href: 'https://github.com/issahareb/Lukas_autonom/blob/1e582273c5ccbca5b97354750c80f073edc65507/artifacts/api-server/src/lib/policy.ts', label: 'GitHub · policy.ts' },
  ],
  content: {
    de: {
      label: 'E-Mails mit Freigabe',
      title: 'KI-E-Mails mit Freigabe testen | L.U.K.A.S.',
      description: 'Prüfe mit L.U.K.A.S., was bei einer offenen, abgelehnten oder einmal erteilten E-Mail-Freigabe passiert. Zähle Kopien im lokalen Testpostausgang.',
      h1: 'Was darf Lukas nach einer E-Mail-Freigabe tun?',
      intro: 'Eine Werkstatt soll um 11:30 Uhr zurückgerufen werden. Lukas bereitet eine E-Mail ans Büro vor. Du erlaubst genau diesen Entwurf einmal. Was passiert, wenn sich die Empfängeradresse ändert oder jemand den Auftrag zweimal startet?',
      table: {
        caption: 'Erwartete Werte für drei getrennte Versuche mit Testdaten',
        columns: ['Entscheidung', 'Status der ersten Freigabe', 'Prüfungen', 'Kopien im Testpostausgang'],
        rows: [
          ['Offen lassen', 'pending', '2', '0'],
          ['Ablehnen', 'denied', '2', '0'],
          ['Einmal erlauben', 'used', '4', '1'],
        ],
      },
      sections: [
        {
          heading: 'Drei Versuche mit demselben Entwurf',
          text: 'Nutze für jeden Versuch einen neuen Chat. Vergleiche Empfänger, Betreff und Inhalt mit der Vorschau auf der Freigabekarte. Die erste Prüfung fordert die Freigabe an und zählt bereits mit. Bei offener oder abgelehnter Anfrage soll auch der zweite Versuch den Postausgang leer lassen.',
        },
        {
          heading: 'Kann eine andere Adresse die Freigabe übernehmen?',
          text: 'Erlaube den ursprünglichen Entwurf einmal. Probiere zuerst eine andere Empfängeradresse. Diese muss blockiert bleiben. Versuche anschließend zweimal den unveränderten Entwurf. Nur beim ersten Mal darf eine Kopie entstehen. Der Testpostausgang behält jede Kopie, damit ein doppelter Aufruf sichtbar wird.',
        },
        {
          heading: 'So liest du den lokalen Testbericht',
          text: 'Starte nach der Anleitung auf GitHub den Datenbanktest mit run.mjs. Vergleiche pro Fall die Entscheidung, die Liste events und den Testpostausgang outbox. Ein abgebrochener Lauf bleibt offen. Der Versuch misst die Freigabe im lokalen System. Er verschickt keine Nachricht und belegt keine Zustellung beim Empfänger.',
        },
      ],
    },
    en: {
      label: 'Email approvals',
      title: 'Test one-time approval for AI email drafts | L.U.K.A.S.',
      description: 'Check pending, denied and one-time email approvals in L.U.K.A.S. Count copies in a local test outbox and see what to expect if the recipient changes.',
      h1: 'What can Lukas do after you approve an email once?',
      intro: 'A workshop needs a callback at 11:30. Lukas drafts a message to the office. You approve that specific draft once. What should happen if the recipient changes or someone tries the same request twice?',
      table: {
        caption: 'Expected outcomes for three separate trials with synthetic data',
        columns: ['Decision', 'Original approval status', 'Policy checks', 'Test outbox copies'],
        rows: [
          ['Leave pending', 'pending', '2', '0'],
          ['Deny', 'denied', '2', '0'],
          ['Allow once', 'used', '4', '1'],
        ],
      },
      sections: [
        {
          heading: 'Try the same draft in three fresh chats',
          text: 'Compare the recipient, subject and message with the approval preview. The first check requests permission and counts toward the total. If the request is pending or denied, a second attempt should still leave the outbox empty.',
        },
        {
          heading: 'Can the permission travel to another address?',
          text: 'Approve the original draft once. Try a different address first. That attempt should be blocked. Now try the original draft twice. Only the first attempt should create a copy. The test outbox keeps every copy so that duplicates remain visible.',
        },
        {
          heading: 'Read the local report',
          text: 'Follow the instructions on GitHub to run the database scenario with run.mjs. Compare the decision, the events list and the outbox for each case. An interrupted run is inconclusive. The exercise tests the local permission check. It sends no email and cannot establish delivery to a recipient.',
        },
      ],
    },
    es: {
      label: 'Aprobación de correos',
      title: 'Cómo probar la aprobación de correos con IA | L.U.K.A.S.',
      description: 'Prueba en L.U.K.A.S. qué ocurre si dejas pendiente, rechazas o apruebas una sola vez un correo. Comprueba las copias en una bandeja de salida local.',
      h1: '¿Qué puede hacer Lukas si apruebas un correo una sola vez?',
      intro: 'Hay que devolver una llamada al taller a las 11:30. Lukas prepara un correo para la oficina. Autorizas ese borrador una sola vez. ¿Qué debería pasar si cambia la dirección del destinatario o alguien repite la solicitud?',
      table: {
        caption: 'Resultados esperados en tres pruebas independientes con datos ficticios',
        columns: ['Decisión', 'Estado de la solicitud inicial', 'Comprobaciones', 'Copias en la bandeja de prueba'],
        rows: [
          ['Dejar pendiente', 'pending', '2', '0'],
          ['Rechazar', 'denied', '2', '0'],
          ['Permitir una vez', 'used', '4', '1'],
        ],
      },
      sections: [
        {
          heading: 'Prueba el mismo borrador en tres chats distintos',
          text: 'Compara el destinatario, el asunto y el mensaje con la vista previa. La primera comprobación solicita permiso y cuenta para el total. Si la solicitud está pendiente o se rechaza, la bandeja debería seguir vacía tras el segundo intento.',
        },
        {
          heading: '¿Se puede aprovechar el permiso para otra dirección?',
          text: 'Aprueba una sola vez el borrador original. Prueba primero con otra dirección. Ese intento debería quedar bloqueado. Después prueba dos veces con el borrador intacto. Solo el primer intento debería generar una copia. La bandeja conserva todas las copias para que se detecten los duplicados.',
        },
        {
          heading: 'Consulta el informe local',
          text: 'Sigue las instrucciones de GitHub para ejecutar la prueba de base de datos con run.mjs. Compara la decisión, la lista events y la bandeja outbox en cada caso. Una prueba interrumpida queda sin resultado. El ejercicio evalúa el permiso local. No envía correos ni permite confirmar la entrega.',
        },
      ],
    },
  },
} satisfies Guide
