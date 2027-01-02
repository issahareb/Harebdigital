import type { Guide } from './types'

export default {
  slug: 'unternehmen',
  related: ['ki-telefonassistent-handwerk', 'autonomer-ki-assistent', 'benchmarks', 'dokumentation'],
  sources: [
    { href: 'https://lukas-enterprise-demo-production.up.railway.app/demo', label: 'Nordlicht Studio · Hotel Fjord' },
    { href: 'https://github.com/issahareb/Lukas_autonom/blob/main/services/enterprise/README.en.md', label: 'GitHub · Enterprise' },
    { href: 'https://github.com/issahareb/Lukas_autonom/blob/main/docs/evaluation/USER-STUDY.md', label: 'GitHub · USER-STUDY.md' },
  ],
  content: {
    de: {
      label: 'Einsatz im Unternehmen',
      title: 'KI-Assistent für Unternehmen und Teams | L.U.K.A.S.',
      description: 'Teste L.U.K.A.S. Enterprise mit einer fiktiven Kundenanfrage. Prüfe Dokumentzugriff, Rollen und Freigaben, bevor dein Team mit echten Daten arbeitet.',
      h1: 'Wie prüft dein Team ein Kundenangebot mit Lukas?',
      intro: 'Im Beispielunternehmen Nordlicht Studio wartet das Hotel Fjord auf ein Angebot. Du kannst im Browser die Unterlagen prüfen, den Entwurf vorlegen und ihn in einer zweiten Rolle freigeben oder ablehnen. Die Simulation nutzt erfundene Daten.',
      sections: [
        { heading: 'Den ersten Fall durchspielen', text: 'Öffne Nordlicht Studio und wähle Hotel Fjord. Vergleiche den Preis im Entwurf mit dem Quelldokument. Lehne den Entwurf bei einer Abweichung ab. Eine Freigabe ermöglicht in der Demo den Download. Es geht keine Nachricht an ein Hotel.' },
        { heading: 'Zugriffsrechte getrennt prüfen', text: 'L.U.K.A.S. Enterprise sieht pro Unternehmen eine eigene Installation mit eigener PostgreSQL-Datenbank vor. Lege für einen Pilotversuch zwei Testkonten an. Eines darf die Preisliste lesen, das andere nur die Anfrage. Prüfe mit derselben Frage, ob das zweite Konto geschützte Preise auch in Zusammenfassungen nicht erfährt.' },
        { heading: 'Vom Beispiel zum Pilotversuch', text: 'Lade die fiktiven Firmendaten aus dem Wissensbereich der Demo herunter. Damit lässt sich der Fall in einer isolierten Installation mit einem Modell wiederholen. Die Simulation hat vorbereitete Antworten. Erst der zweite Versuch zeigt, wie das gewählte Modell arbeitet und was der Vorgang kostet.' },
        { heading: 'Vor dem Start Erfolgskriterien festlegen', text: 'Vergleiche Bearbeitungszeit, notwendige Korrekturen und Kosten je richtig abgeschlossenem Vorgang mit eurem bisherigen Ablauf. Zähle abgebrochene Fälle mit. Bei einem Zugriff auf gesperrte Daten oder einem Versand ohne Zustimmung stoppt der Pilot.' },
      ],
    },
    en: {
      label: 'For businesses',
      title: 'AI assistant for teams and businesses | L.U.K.A.S.',
      description: 'Test L.U.K.A.S. Enterprise on a fictional client request. Check document access, team roles and approvals before working with real customer data.',
      h1: 'How can your team review a client quote with Lukas?',
      intro: 'Hotel Fjord is waiting for a quote from the fictional company Nordlicht Studio. In your browser, check the documents, submit the draft and switch roles to approve or reject it. The simulation uses fictional data.',
      sections: [
        { heading: 'Walk through the first case', text: 'Open Nordlicht Studio and choose Hotel Fjord. Compare the price in the draft with the source document. Reject the draft if the figures differ. Approval unlocks a download in the demo. No email goes to a hotel.' },
        { heading: 'Check document access separately', text: 'Each organisation runs its own L.U.K.A.S. Enterprise installation and PostgreSQL database. For a pilot, set up two test accounts. One can read the price list, the other only the request. Ask both the same question and check that summaries also keep restricted prices out of the second account.' },
        { heading: 'Take the example into a pilot', text: 'Download the fictional company data from the knowledge section in the demo. Use it to repeat the case with a model in an isolated installation. The simulation uses scripted answers. The second exercise shows how your chosen model performs and what the task costs.' },
        { heading: 'Decide what counts as success', text: 'Compare turnaround time, corrections and cost per correctly completed case against your existing process. Include failed attempts. Stop the pilot if a user sees restricted data or a message goes out without approval.' },
      ],
    },
    es: {
      label: 'Para empresas',
      title: 'Asistente de IA para empresas y equipos | L.U.K.A.S.',
      description: 'Prueba L.U.K.A.S. Enterprise con una solicitud ficticia. Revisa los permisos de acceso, las funciones del equipo y las aprobaciones antes de usar datos reales.',
      h1: '¿Cómo revisa tu equipo un presupuesto con Lukas?',
      intro: 'El Hotel Fjord espera un presupuesto de la empresa ficticia Nordlicht Studio. Desde el navegador puedes consultar los documentos, presentar el borrador y cambiar de rol para aprobarlo o rechazarlo. La simulación utiliza datos ficticios.',
      sections: [
        { heading: 'Probar el primer caso', text: 'Abre Nordlicht Studio y elige Hotel Fjord. Compara el importe del borrador con el documento original. Si las cifras difieren, recházalo. En la demostración, la aprobación permite descargar el borrador. El hotel no recibe ningún correo.' },
        { heading: 'Comprobar el acceso a documentos', text: 'Cada empresa tiene su propia instalación de L.U.K.A.S. Enterprise y su propia base de datos PostgreSQL. Para la prueba, crea dos cuentas. Una puede consultar las tarifas y la otra solo la solicitud. Haz la misma pregunta a ambas y comprueba que la segunda tampoco recibe precios restringidos en los resúmenes.' },
        { heading: 'Pasar a una prueba piloto', text: 'Descarga los datos de la empresa ficticia desde la sección de conocimiento de la demo. Úsalos para repetir el caso con un modelo en una instalación aislada. La simulación utiliza respuestas preparadas. La segunda prueba permite medir el rendimiento del modelo elegido y el coste de la tarea.' },
        { heading: 'Definir los criterios de éxito', text: 'Compara el tiempo de respuesta, las correcciones y el coste por caso resuelto correctamente con tu proceso habitual. Incluye los intentos fallidos. Detén la prueba si alguien ve datos restringidos o se envía un mensaje sin autorización.' },
      ],
    },
  },
} satisfies Guide
