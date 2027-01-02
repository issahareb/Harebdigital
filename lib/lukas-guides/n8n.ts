import type { Guide } from './types'

export default {
  slug: 'n8n',
  related: ['unternehmen', 'email-freigabe', 'ki-telefonassistent-handwerk', 'dokumentation'],
  sources: [
    { href: 'https://github.com/issahareb/Lukas_autonom/tree/61aa6ec234b9943b9d6c5339a906f8f9aa12e01b/examples/n8n', label: 'L.U.K.A.S. · n8n · 01–05 (JSON)' },
    { href: 'https://docs.n8n.io/workflows/export-import/', label: 'n8n · Import JSON' },
  ],
  content: {
    de: {
      label: 'n8n-Vorlagen',
      title: 'Fünf n8n-Vorlagen für L.U.K.A.S. zum Ausprobieren',
      description: 'Importiere fünf n8n-Workflows für L.U.K.A.S. und prüfe Kundenanfragen, E-Mail-Freigaben, Telefonnotizen, Angebote und Tagespläne mit fiktiven Daten.',
      h1: 'Wie testest du die fünf n8n-Vorlagen für L.U.K.A.S.?',
      intro: 'Zehn Hefte, zwei Angebote und ein geändertes Budget. Mit Vorlage 04 aus dem L.U.K.A.S.-Projekt von Issa Hareb bei Hareb Digital kannst du in n8n nachvollziehen, wie sich die Entscheidung ändert. Jede Vorlage läuft einzeln mit erfundenen Daten.',
      sections: [
        {
          heading: 'Eine Vorlage in n8n importieren',
          text: 'Öffne auf GitHub die Datei 04-quote-comparison.json und wähle „Download raw file“. Öffne in einer lokalen n8n-Testinstanz einen leeren Workflow. Wähle im Menü „Import JSON“ oder bei älteren Versionen „Import from File“. Lass den Workflow unveröffentlicht.',
        },
        {
          heading: 'Was passiert, wenn das Budget sinkt?',
          text: 'Prüfe die Daten in „Sample input“. Starte „Execute workflow“ und öffne die JSON-Ausgabe des letzten Knotens. Mit Versand kosten zehn Hefte bei Nord 205 € und bei Süd 202 €. Bei 210 € Budget bleiben bei Süd 8 € übrig. Setze budgetCents auf 20000 und starte den ganzen Ablauf erneut. Jetzt fehlen selbst bei Süd 2 €.',
        },
        {
          heading: 'Fehlende Versandkosten erkennen',
          text: 'Setze bei Süd den Wert shippingCents auf null, das JSON-Schlüsselwort für eine fehlende Angabe. Die Vorlage lässt die Rangfolge offen. Trage stattdessen die Zahl 0 ein, wenn der Versand ausdrücklich kostenlos ist. Dann beträgt der Gesamtpreis bei Süd 190 €.',
        },
        {
          heading: 'Was bleibt eine Simulation?',
          text: 'Die Vorlagen rufen kein KI-Modell auf und verbinden sich weder mit einem Lukas-Konto noch mit deinem CRM oder Postfach. Der Prüfbeleg aus Vorlage 02 lässt sich kopieren. Verwende ihn nie zum Versand. Die tatsächliche Freigabe erteilst du in Lukas. Für den Betrieb mit echten Daten musst du die Anbindung und die Zugriffsrechte separat einrichten.',
        },
      ],
      table: {
        columns: ['Vorlage', 'Was du änderst', 'Was du prüfen kannst'],
        rows: [
          ['01 · Kundenanfrage', 'Liefertermin ergänzen', 'Die Rückfrage entfällt im Entwurf.'],
          ['02 · E-Mail-Freigabe', 'Entscheidung auf „denied“ setzen', 'Der simulierte Postausgang bleibt leer.'],
          ['03 · Telefon und CRM', 'Weitergabe der ersten Anfrage ablehnen', 'In der Prüfliste bleibt ein Eintrag. Das CRM bleibt unverändert.'],
          ['04 · Angebote', 'Budget auf 200 € senken', 'Beim günstigsten Angebot fehlen 2 €.'],
          ['05 · Tagesübersicht', 'stopped auf true setzen', 'Der Not-Stopp steht an erster Stelle.'],
        ],
      },
    },
    en: {
      label: 'n8n templates',
      title: 'Five n8n workflow templates for L.U.K.A.S.',
      description: 'Import five n8n workflows for L.U.K.A.S. and use sample data to check customer requests, email approvals, phone inquiries, quotes and daily priorities.',
      h1: 'How do you try the five n8n templates for L.U.K.A.S.?',
      intro: 'Ten notebooks, two quotes and a smaller budget. Template 04 from the L.U.K.A.S. project by Issa Hareb at Hareb Digital lets you see how the decision changes in n8n. Each template runs on its own with fictional data.',
      sections: [
        {
          heading: 'Import one template into n8n',
          text: 'Open 04-quote-comparison.json on GitHub and select “Download raw file”. Create an empty workflow in a local n8n test instance. Choose “Import JSON” in the menu or “Import from File” in older versions. Leave the workflow unpublished.',
        },
        {
          heading: 'What happens when the budget drops?',
          text: 'Check “Sample input”, choose “Execute workflow” and inspect the JSON output of the last node. Including shipping, ten notebooks cost €205 from Nord or €202 from Süd. With €210 to spend, choosing Süd leaves €8. Change budgetCents to 20000 and run the entire workflow again. Even Süd is now €2 over budget.',
        },
        {
          heading: 'Check a missing shipping price',
          text: 'Set shippingCents for Süd to the JSON value null. The workflow leaves the ranking open until the cost is known. If the supplier explicitly offers free shipping, enter the number 0 instead. The total for Süd then drops to €190.',
        },
        {
          heading: 'What does the simulation cover?',
          text: 'The templates run without model calls or connections to a Lukas account, CRM or mailbox. Anyone can copy the sample receipt in template 02. Never use it to authorize delivery. Approve the actual action in Lukas. A live setup requires separate connections and access controls.',
        },
      ],
      table: {
        columns: ['Template', 'Change', 'Expected result'],
        rows: [
          ['01 · Customer inquiry', 'Add a delivery deadline', 'The draft no longer asks for a date.'],
          ['02 · Email approval', 'Set the decision to “denied”', 'The simulated outbox stays empty.'],
          ['03 · Phone and CRM', 'Decline forwarding for the first inquiry', 'One record remains for review. The CRM stays unchanged.'],
          ['04 · Quotes', 'Lower the budget to €200', 'The lowest offer exceeds the budget by €2.'],
          ['05 · Daily briefing', 'Set stopped to true', 'The emergency stop appears first.'],
        ],
      },
    },
    es: {
      label: 'Plantillas de n8n',
      title: 'Cinco plantillas de n8n para probar con L.U.K.A.S.',
      description: 'Importa cinco flujos de n8n para L.U.K.A.S. y revisa consultas, aprobaciones de correo, llamadas, presupuestos y tareas diarias con datos ficticios.',
      h1: '¿Cómo se prueban las cinco plantillas de n8n para L.U.K.A.S.?',
      intro: 'Diez cuadernos, dos ofertas y un presupuesto más ajustado. Con la plantilla 04 del proyecto L.U.K.A.S. de Issa Hareb en Hareb Digital puedes ver cómo cambia la decisión en n8n. Cada plantilla funciona por separado con datos ficticios.',
      sections: [
        {
          heading: 'Importa una plantilla en n8n',
          text: 'Abre 04-quote-comparison.json en GitHub y selecciona «Download raw file». Crea un flujo vacío en una instancia local de prueba de n8n. En el menú elige «Import JSON» o «Import from File» en versiones anteriores. Deja el flujo sin publicar.',
        },
        {
          heading: '¿Qué pasa si reduces el presupuesto?',
          text: 'Revisa «Sample input», pulsa «Execute workflow» y abre el resultado JSON del último nodo. Con el envío incluido, diez cuadernos cuestan 205 € en Nord y 202 € en Süd. Con un presupuesto de 210 € te sobran 8 € si eliges Süd. Cambia budgetCents a 20000 y vuelve a ejecutar el flujo completo. Ahora faltan 2 € incluso para la oferta de Süd.',
        },
        {
          heading: 'Comprueba qué ocurre si falta el coste del envío',
          text: 'En la oferta de Süd asigna el valor JSON null a shippingCents. La plantilla deja la comparación pendiente hasta conocer el importe. Si el proveedor confirma que el envío es gratuito, introduce el número 0. El total de Süd baja a 190 €.',
        },
        {
          heading: '¿Qué límites tiene la simulación?',
          text: 'Las plantillas funcionan sin llamar a un modelo de IA ni conectarse a una cuenta de Lukas, un CRM o un buzón de correo. El comprobante de la plantilla 02 se puede copiar. Nunca lo uses para autorizar un envío. Aprueba la acción real en Lukas. Para trabajar con datos reales tienes que configurar las conexiones y los permisos por separado.',
        },
      ],
      table: {
        columns: ['Plantilla', 'Cambio', 'Resultado esperado'],
        rows: [
          ['01 · Consulta del cliente', 'Añade la fecha de entrega', 'El borrador deja de pedir la fecha.'],
          ['02 · Aprobación de correo', 'Cambia la decisión a «denied»', 'La bandeja de salida simulada queda vacía.'],
          ['03 · Teléfono y CRM', 'Rechaza la transferencia de la primera consulta', 'Queda un registro por revisar. El CRM sigue sin cambios.'],
          ['04 · Ofertas', 'Reduce el presupuesto a 200 €', 'La oferta más económica supera el límite en 2 €.'],
          ['05 · Resumen diario', 'Asigna true a stopped', 'La parada de emergencia aparece en primer lugar.'],
        ],
      },
    },
  },
} satisfies Guide
