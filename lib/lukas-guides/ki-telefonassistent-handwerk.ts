import type { Guide } from './types'

export default {
  slug: 'ki-telefonassistent-handwerk',
  related: ['unternehmen', 'email-freigabe', 'n8n', 'dokumentation'],
  sources: [
    { href: 'https://github.com/issahareb/Lukas_autonom/tree/1e582273c5ccbca5b97354750c80f073edc65507/examples/phone-approval', label: 'GitHub · L.U.K.A.S. · Callback & approval examples · DE / EN' },
    { href: 'https://github.com/issahareb/Lukas_autonom/blob/1e582273c5ccbca5b97354750c80f073edc65507/artifacts/api-server/src/lib/callbacks.ts', label: 'GitHub · callbacks.ts' },
    { href: 'https://github.com/issahareb/Lukas_autonom/blob/main/docs/TELNYX.md', label: 'GitHub · Telnyx' },
  ],
  content: {
    de: {
      label: 'Rückrufe im Handwerk',
      title: 'KI-Telefonassistent fürs Handwerk | L.U.K.A.S.',
      description: 'Ein Kunde ändert seinen Rückruf von 10 auf 11:30 Uhr. Prüfe mit L.U.K.A.S., welcher Auftrag aktiv bleibt und was bei fehlender Nummer passiert.',
      h1: 'Der Kunde ändert die Uhrzeit. Wann ruft der Betrieb zurück?',
      intro: 'Ein Kunde möchte vom Heizungsbetrieb um 10 Uhr zurückgerufen werden. Kurz darauf sagt er „Doch lieber um 11:30 Uhr“. Mit dem lokalen Beispiel für L.U.K.A.S. kannst du nachsehen, welcher Auftrag gespeichert bleibt. Das Telefon klingelt dabei nie.',
      table: {
        caption: 'Heizungswartung · erwarteter Stand nach der Änderung, Ortszeit Berlin',
        columns: ['Rückruf', 'Status', 'Ausgeführte Anrufe'],
        rows: [
          ['10:00 Uhr', 'Storniert', '0'],
          ['11:30 Uhr', 'Geplant', '0'],
        ],
      },
      sections: [
        {
          heading: 'Welche Dienste brauchst du?',
          text: 'Der lokale Versuch mit Beispieldaten kostet 0 € an Telefonie- und Modellgebühren. Für einen echten Anruf nutzt die hier dokumentierte Variante eine Rufnummer und ein Sprachprofil von Telnyx sowie ein OpenAI-Projekt. Die Kosten hängen von den Tarifen und der Gesprächsdauer ab.',
        },
        {
          heading: 'Fehlt die Nummer?',
          text: 'Beginne ohne Rückrufnummer und ohne hinterlegten Kontakt im Gespräch. Die Planung soll das fehlende Ziel melden und keinen Auftrag anlegen. Für den zweiten Versuch nimmst du einen fiktiven Kontakt, bei dem ausgehende Anrufe erlaubt sind.',
        },
        {
          heading: 'Warum 10 Uhr stehen bleiben kann',
          text: 'Plane zunächst 10 Uhr ein. Ein zweiter Planungsversuch für denselben Kontakt soll den bestehenden Auftrag zurückgeben. Die neue Uhrzeit allein ersetzt den Eintrag nicht. Im Beispiel stornierst du den alten Auftrag ausdrücklich und legst erst dann den Rückruf für 11:30 Uhr an.',
        },
        {
          heading: 'Was du im Protokoll prüfen kannst',
          text: 'Vergleiche im lokalen Datenbanktest den Stand vor und nach der Korrektur. Es darf genau ein aktiver Auftrag übrig bleiben. 11:30 Uhr in Berlin entspricht im Winter 10:30 UTC und im Sommer 09:30 UTC. Die Eingaben sind bereits strukturiert. Spracherkennung, Kalenderbuchungen und echte Telefonate prüfst du separat.',
        },
      ],
    },
    en: {
      label: 'Callbacks for tradespeople',
      title: 'AI phone assistant for trades and contractors | L.U.K.A.S.',
      description: 'A customer moves a callback from 10:00 to 11:30. Check which job stays active in L.U.K.A.S. and how to handle a missing number without making a call.',
      h1: 'A customer changes the callback time. Which job stays active?',
      intro: 'A customer asks a heating contractor to call back at 10:00, then changes the request to 11:30. The L.U.K.A.S. example lets you inspect the schedule locally without ringing a phone.',
      table: {
        caption: 'Heating maintenance · expected records after the change, Berlin time',
        columns: ['Callback', 'Status', 'Calls made'],
        rows: [
          ['10:00', 'Cancelled', '0'],
          ['11:30', 'Scheduled', '0'],
        ],
      },
      sections: [
        {
          heading: 'Which services do you need?',
          text: 'The local example incurs €0 in phone and model fees. The documented live setup uses a Telnyx number and voice profile plus an OpenAI project. Actual charges depend on rates and call duration.',
        },
        {
          heading: 'Start without a phone number',
          text: 'Leave the number blank and remove any known contact from the conversation. The scheduler should report the missing destination and create zero jobs. For the next attempt use a fictional contact who permits outbound calls.',
        },
        {
          heading: 'Why the job may still say 10:00',
          text: 'Schedule the first callback for 10:00. A second request for the same contact should return the existing job. Supplying a new time alone does not replace it. The example explicitly cancels the original job before scheduling the 11:30 callback.',
        },
        {
          heading: 'Read the schedule in the right time zone',
          text: 'Compare the records before and after the change in the local database test. Expect one active job. In Berlin, 11:30 corresponds to 10:30 UTC in winter and 09:30 UTC in summer. The test starts with structured inputs. Speech recognition, calendar bookings and actual calls need separate checks.',
        },
      ],
    },
    es: {
      label: 'Devolución de llamadas',
      title: 'Asistente telefónico con IA para instaladores | L.U.K.A.S.',
      description: 'Un cliente cambia la hora de una llamada de las 10:00 a las 11:30. Comprueba qué tarea queda activa en L.U.K.A.S. y qué ocurre si falta el número.',
      h1: 'Si el cliente cambia de hora, ¿cuándo hay que llamarlo?',
      intro: 'Un cliente pide a una empresa de calefacción que le devuelva la llamada a las 10:00. Después cambia la hora a las 11:30. El ejemplo de L.U.K.A.S. permite consultar la programación local sin llamar a nadie.',
      table: {
        caption: 'Mantenimiento de la calefacción · registros previstos tras el cambio, hora de Berlín',
        columns: ['Llamada', 'Estado', 'Llamadas realizadas'],
        rows: [
          ['10:00', 'Cancelada', '0'],
          ['11:30', 'Programada', '0'],
        ],
      },
      sections: [
        {
          heading: '¿Qué servicios necesitas?',
          text: 'El ejemplo local tiene un coste de 0 € en telefonía y uso del modelo. La configuración documentada para llamadas reales requiere un número y un perfil de voz de Telnyx y un proyecto de OpenAI. El coste depende de las tarifas y de la duración de la llamada.',
        },
        {
          heading: 'Empieza sin número de teléfono',
          text: 'Deja el número en blanco y comprueba que la conversación no tenga un contacto guardado. El sistema debería indicar que falta el destinatario y dejar la lista de tareas vacía. Para el segundo intento usa un contacto ficticio que permita llamadas salientes.',
        },
        {
          heading: 'Por qué puede seguir figurando la hora inicial',
          text: 'Programa la primera llamada para las 10:00. Un segundo intento con el mismo contacto debería devolver la tarea existente. Cambiar solo la hora de la solicitud no sustituye la tarea. En el ejemplo se cancela primero la anterior y después se programa otra para las 11:30.',
        },
        {
          heading: 'Comprueba el horario en el registro',
          text: 'Compara los registros de la base de datos local antes y después del cambio. Solo debería quedar una tarea activa. En Berlín, las 11:30 equivalen a las 10:30 UTC en invierno y a las 09:30 UTC en verano. La prueba parte de datos estructurados. El reconocimiento de voz, las reservas de calendario y las llamadas reales se evalúan por separado.',
        },
      ],
    },
  },
} satisfies Guide
