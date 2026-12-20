TURNIERSTUDIO V8.0 | Regenthal
================================
Zwei Programme: Leitung und Spielbetrieb
Deutsch / Português (BR) / Français / English (GB)

WELCHES PAKET?
- Einzelne HTML-Datei (Leitung): direkt im Browser auf einem Laptop öffnen.
  Kein Netzwerk oder weiteres Gerät erforderlich. Spielplan erstellen und
  "Turnier starten" wählen; im Reiter "Ergebnisse eintragen" Ergebnisse erfassen.
- GitHub-Leitung und GitHub-Spielbetrieb: jedes ZIP separat entpacken und alle
  enthaltenen Dateien in ein eigenes GitHub-Pages-Repository hochladen.
  HTTPS-Seite vor dem Turnier auf allen Geräten öffnen. Wenn erlaubt,
  zum Home-Bildschirm hinzufügen und vollständigen Offline-Neustart testen.
  Die Apps synchronisieren sich NICHT automatisch über GitHub!
- PWA-LAN-Paket: beide Programme und lokaler Python-Server. Kein Internet
  und keine SIM erforderlich, aber Verbindung zwischen Geräten über WLAN.

LOKALER WLAN-BETRIEB
1. PWA-LAN-ZIP vollständig auf dem zentralen Laptop entpacken.
2. Python 3 erforderlich. START-Mac-Linux.command bzw. START-Windows.bat
   starten (alternativ im entpackten Ordner: python3 server.py).
3. Terminal zeigt PIN und Adressen. Auf dem Laptop /index.html öffnen.
   Andere Geräte verbinden sich mit demselben WLAN und öffnen
   http://<Laptop-IP>:8080/spielbetrieb/index.html.
4. In der Leitung "Zugänge", Betriebsart "Lokales WLAN" wählen,
   Server-PIN eingeben und Plan veröffentlichen. Zugänge für Teams/Felder
   erstellen und die Einladungs-QR-Codes verteilen.
5. Gastgeräte melden Ergebnisse. Leitung prüft/übernimmt Meldungen.
   Empfangene Bestätigungen räumen den Ausgang auf den Gastgeräten auf.
   Nach Phasenfreigabe wird der aktualisierte Plan synchronisiert.
   Lokaler PIN der Leitungsoberfläche und Server-PIN sind unterschiedlich.
   Rechner und Server während des Turniers eingeschaltet lassen.
   Keine öffentliche Portweiterleitung; nur ein vertrauenswürdiges WLAN.

OFFLINE OHNE NETZ (QR)
Vorab die beiden HTTPS-GitHub-Seiten auf den Geräten öffnen und offline
testen. Zugänge als JSON-Datei je Feld/Team verteilen und im Spielbetrieb
importieren. Bei Ergebnis- oder Spirit-Eingabe auf dem Gastgerät bleibt
die Meldung gespeichert. Unter "Übertragung" können mehrere Meldungen in
nummerierten grafischen QR-Codes gezeigt werden. Leitung: "Scannen",
Kameraberechtigung erlauben, jeden Code aufnehmen und prüfen. Erst nach
Bestätigung durch die Leitung den Bestätigungs-QR am Gastgerät scannen.
Nur die bestätigten Meldungen verlassen den Ausgang. Bei Konflikten
einzeln prüfen. Datei- und Textcode-Import sind Alternativen zur Kamera.
Kamera braucht HTTPS oder localhost und Freigabe durch Browser/Schul-IT.
Offline-Zugänge nach neuen Phasen aktualisieren (neue Zugangsdatei).
Bei Geräten, die keine Speicherung/Dateifreigabe erlauben: zentral erfassen.

DATEN UND WECHSEL VON V6/V7
Sichern Sie vor Versionswechsel die vollständigen JSON-Daten in der Leitung.
Daten liegen im LocalStorage des jeweiligen Browsers und der jeweiligen
Web-Adresse; neues Repository/anderes Gerät bedeutet getrennte Speicherung.
In V7 über "Mehr" > "Archiv"/"Datensicherung" importieren. V6-Backups
werden unterstützt; bei älteren Presidents-Cup-Plänen bleibt deren alter
Platzierungsmodus erhalten. PDF und CSV sind Auswertungen, kein Backup.
Gast-Zugänge sind keine zentralen Backups. Keine privaten Daten öffentlich
auf GitHub hochladen. Getrennte App-Oberflächen sind keine Sicherheitsgrenze.

WEITERHIN ENTHALTEN (V6)
- Modusprognose aller Phasen, Priorität und Vorschlag kürzerer Spielzeiten
- Gruppenphase -> Hauptrunden A/B -> Halbfinale/Überkreuz -> Plätze
- Getrennte Hauptrunden: getrennte Abschlussoptionen
- Vorläufiger gesamter Spielplan, Platzhalter und Phasen-Endzeiten
- Schiri-Vorschläge automatisch, Parallel-Einsätze nach Kapazität
- Kompakte Organisation, Mitgliederlisten und Aufgaben
- Separate Leitungs- und Spielbetrieb-Pakete, Rollenhilfe in vier Sprachen

NEU IN V7
- Herkunftsregel vor der Modusauswahl und in der Prognose berücksichtigt.
- Phasenweise aktivieren: Vorrunde, Hauptrunden/Ligen, K.-o., Platzierung.
- Regeln für die nächste Phase können vor deren Freigabe angepasst werden.
- Gegnerbeschränkung und getrennte Gruppen bleiben unabhängige Regeln.
- Einheitliche Namen Hauptrunden A/B; eigene Rundennamen möglich.
- Mannschaftslisten und Mannschafts-PDF nach Herkunft und Namen sortiert.
- Kompakter Hinweis zur Prognose.
- Neun Anleitungen (PDF sowie bearbeitbare Word-Dateien) separat verfügbar.

Die Prognose ist ein berechneter möglicher Verlauf, keine Garantie für jede
spätere Qualifikation. Die App wurde mit automatisierten Tests geprüft.
Auf echten Schul-iPads/Macs sind Offline-Neustart, Kamera, Ablage und Druck
noch vor dem Sporttag zu erproben. Siehe die gesonderten PDF-Anleitungen.

NEU IN V7.1
- Gruppen- und Ligeneinteilung nach Herkunft: Erläuterung und Beispiel
  direkt im Planungsbereich in vier Sprachen.
- Verbesserte Grenzfälle bei Schweizer Freilosen, K.-o.-Gleichstand,
  Herkunftsprüfung und Schiedsrichterzuordnung.
- Automatisierte Stabilitätstests; siehe beiliegenden Prüfbericht.
- Update auf GitHub: alle Dateien des entsprechenden ZIP ersetzen,
  vorher JSON-Sicherung erstellen und danach online neu laden.

NEU IN V7.2
- Platzierungsspiele im Modus Hauptrunden A/B mit Halbfinale/Überkreuz:
  keine Einzelblöcke. Dreiergruppen spielen alle gegen alle, Vierergruppen
  Halbfinale/Platzierung, Zweiergruppen direkt. Überkreuz-Anzahl wird bei
  Bedarf angepasst. Vorschau, Freigabe und Wertung wurden aktualisiert.
- 86 gezielte Turniersimulationen und weitere Regressionstests bestanden.
- Vorhandene bereits freigegebene Begegnungen bleiben unverändert.

NEU IN V8.0
- Optionale Duelle zwischen benachbarten Platzierungsblöcken (z. B. 8/9).
- Vorschlag mit Spielzahlvergleich und Endzeitprüfung; manuelle Freigabe.
- Ohne Zusatzspiele abschließen oder ausgewählte Duelle spielen.
- Umfangreiche Regressionstests bestanden; siehe Prüfbericht.

NEU IN V8.0 – TURNIERBAUKASTEN UND LIGAPHASE
===========================================
In Planung → Turniermodus:
- Ligaphase → Platzierung (Champions-League-Prinzip): Gegnerzahl auswählen.
  Alle Begegnungen stehen im Voraus fest, jeder hat dieselbe Zahl verschiedener
  Gegner. Eine gemeinsame Rangliste entscheidet über die Platzierungsblöcke.
  Bei einer ungeraden Teamzahl sind nur gerade Gegnerzahlen möglich.
  Beispiel: 12 Mannschaften, 4 Gegner = 24 Spiele in der Ligaphase.
  Drei Viererblöcke (Plätze 1–4, 5–8, 9–12) spielen anschließend jeweils
  Halbfinale und Platzierung, zusammen 12 Spiele. Gesamt: 36 Spiele, sechs
  Spiele je Mannschaft. Alternative: direkt die Endtabelle ohne Platzierung.
  Dreierblöcke spielen jeder gegen jeden; Zweierblöcke spielen einmal.
  Zusätzliche Platzierungsduelle bleiben freiwillig und werden nur nach
  Auswahl und Zeitprüfung freigegeben.
- Individuelle Turnierphasen: Phase hinzufügen, Form wählen, Reihenfolge mit
  den Pfeiltasten ändern. Phasen: alle gegen alle, Gruppen, parallele Ligen,
  Schweizer System, Ligaphase mit ausgewählten Gegnern, K.-o., Halbfinale /
  Überkreuz / Platzierung und reine Platzierungsblöcke.
  Beispiel laden: Schweizer (3 Runden) → Gruppen (2) → Halbfinale/Überkreuz/
  Platzierung. Jede Schweizer Phase wertet nur ihre eigenen Runden aus.
  Gleichrangige Gruppen werden nach Gruppenrang zusammengeführt; Ligen sind
  dagegen nach Leistungsstärke gestaffelt. Der jeweils nächste Abschnitt
  wird nach Abschluss und Freigabe der vorherigen Phase verbindlich.
  Ohne Teamauswahl sind alle Mannschaften dabei. Bei manueller Teamauswahl
  gelten die Ranglisten der letzten Phase für die dort beteiligten Teams.
  Eigene Phasendauer ist optional (leere Eingabe = allgemeine Spielzeit).
  Unter Vorlagen kann die Konfiguration wiederverwendbar gespeichert werden.
- Im Spielplan stehen Folgebegegnungen vorab als Rang-/Sieger-/Verlierer-
  Platzhalter. Sie sind Prognosen, keine realen Ergebnisse.

WICHTIG: Das Schulmodell ist von einer Ligaphase mit ausgewählten Gegnern
inspiriert, keine exakte Kopie des UEFA-Formats. Gleich viele Begegnungen
bedeuten nicht automatisch gleich starke Gegner. Harte Begegnungsverbote
können eine gleichmäßige Verteilung oder einzelne spätere Platzierungsduelle
unmöglich machen. Das Programm zeigt dann einen Hinweis; gegebenenfalls
Gegnerzahl oder Einschränkungen ändern. Bei Schweizer Runden mit ungerader
Teamzahl wird ein Freilos möglichst ausgewogen vergeben. Prognosen beruhen
auf simulierten Ergebnissen und sind weder eine Garantie für alle denkbaren
Folgepaarungen noch eine mathematisch optimale Zeitplanung.
