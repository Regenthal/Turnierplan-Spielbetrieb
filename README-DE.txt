TURNIERSTUDIO V8.8 | Regenthal

TURNIERSTUDIO 8.8  ·  PRAXISTEST  ·  31.12.2026
Direktverbindung zwischen Turnierleitung und Schiedsrichtern

VOR DEM UPDATE
Das laufende Turnier als vollständiges JSON-Backup sichern. Offene Ergebnisse auf den Feldgeräten vor dem Wechsel möglichst bestätigen oder als Datei sichern. Die bisherigen Browserdaten behalten. Für den ersten Versuch ein Probeturnier verwenden.

GITHUB PAGES
Das Paket „Leitung“ und das Paket „Spielbetrieb“ getrennt entpacken. Den Inhalt jeweils direkt in die bisherige Website der passenden Rolle hochladen. Für bestehende 8.7-Seiten genügen technisch die jeweilige index.html und sw.js. Die Anleitung und der Prüfbericht sind zusätzlich aktualisiert. Nicht die beiden gleichnamigen index.html vertauschen. Der bisherige Ordner webrtc-test kann als eigenständiger Test bestehen bleiben. Version 8.8 benötigt ihn nicht und kann sich nicht mit der Testseite 0.4 koppeln.

Auf allen Geräten die Seiten zunächst online über HTTPS öffnen. Bei alter Versionsanzeige alle zugehörigen Tabs schließen, neu öffnen und unten V8.8 prüfen. Für den Betrieb ohne Internet die lokale Verfügbarkeit zuvor prüfen. Für die Direktverbindung muss das gemeinsame WLAN eingeschaltet bleiben und Verbindungen zwischen den Geräten erlauben. Ein Turnierserver ist dafür nicht nötig. Das Paket PWA-LAN enthält zusätzlich die bisherige lokale Serverlösung. Bei HTTP kann der Browser die Kamera sperren.

ERSTER TEST MIT DREI GERÄTEN
1. Smartphone mit Chrome als Leitung öffnen. In einem Probeturnier mit mindestens zwei Feldern den Spielplan erzeugen und das Turnier starten. Unter „Zugänge“ die Betriebsart „Direkt · QR · Datei / AirDrop“ wählen. Schiedsrichter und deren Ergebniseingabe freigeben. Die Sichtbarkeit der übrigen Spiele und Tabellen nach Bedarf festlegen.
2. Unter „Zugänge“ oder „Übertragung“ bei Feld 1 „Feld koppeln“ wählen. Ein aktiver Schiedsrichterzugang für das Feld wird wiederverwendet oder bei Bedarf angelegt. QR-Codes nur dem vorgesehenen Gerät zeigen.
3. Am iPad mit Safari die neue Seite Spielbetrieb öffnen. „Schiedsrichter“ und „Mit Leitung verbinden“ wählen. Bei einem früheren Turnier zunächst „Zugang wechseln“ nutzen. Die Einladung mit dem iPad scannen. Alle QR-Teile im automatischen Wechsel abwarten. Dann mit der Leitung die Antwort des iPads scannen. Den Spielplan am Feld bestätigen. Bei Problemen hochkant scannen oder die Kopplungsdatei bzw. den Textcode verwenden. Der Zahlencode des lokalen Servers wird hier nicht benötigt.
4. Über Feld 2 das Lenovo mit Firefox genauso verbinden. Die erste Verbindung bleibt bestehen. Je Feld ein Gerät und pro Gerät einen aktiven Tab verwenden.
5. An beiden Feldern je ein Ergebnis im Spielplan speichern. Im Normalfall erscheint kein Ergebnis-QR. Bei automatischer Übernahme wird ein konfliktfreies Schiedsrichterergebnis direkt bestätigt. Andernfalls bei der Leitung unter „Übertragung“ prüfen, annehmen oder ablehnen. Der Eingang allein entfernt keine offene Meldung am Feld. „Ausstehend 0“ am Feld und in der verbundenen Leitungsansicht kontrollieren. Auch eine Ablehnung beendet die Übertragung, deshalb zusätzlich den offiziellen Spielstand vergleichen.
6. Nur am iPad das WLAN ausschalten, Seite geöffnet lassen und ein weiteres Spiel speichern. Währenddessen auf dem Lenovo ein Ergebnis senden. WLAN am iPad wieder einschalten. Bei längeren Ausfällen zuerst an der Leitung und dann am Feld „Schnellkopplung“ wählen, sofern angeboten. Die Leitung liest nur die Antwort des Feldes ein. Andernfalls beidseitig neu koppeln. Prüfen, ob jede Meldung genau einmal vorliegt.
7. Bei Problemen vor dem Schließen oder Neuladen auf beiden Geräten unter „Übertragung“ das Verbindungsprotokoll speichern. Es enthält Status und Ereignisse, keine Zugangsschlüssel oder Kopplungscodes.

GRENZEN DER TESTVERSION
Direkt gekoppelt werden die Felder 1 bis 9 mit Schiedsrichterzugang. Teams und Zuschauer verwenden die bisherigen Wege. Geänderte freigegebene Pläne werden an verbundene Felder übertragen. Während einer Eingabe wird die Übernahme zurückgestellt. Bei geändertem Feld oder einem inzwischen ungültigen Zugang offene Meldungen prüfen. Übertragung per QR, JSON und Teilen/AirDrop bleibt möglich. „Trennen“ beendet nur die Verbindung. Einen nicht mehr benötigten Zugang unter „Zugänge“ widerrufen.

Bildschirmsperre, Browserwechsel und das Schulnetz können eine Verbindung unterbrechen. Die Schnellkopplung wird während einer bestehenden Verbindung vorbereitet. Nach Neuladen der Website ist eine neue Kopplung nötig. Offene Meldungen bleiben bei erfolgreicher lokaler Speicherung im bisherigen Browser und Zugang erhalten. Eine neue Kopplung für dasselbe Feld sollte den bisherigen aktiven Zugang verwenden.


HINWEISE AUS FRÜHEREN VERSIONEN

NEU IN V8.6
Kompakte Planung, Phasen über mehrere Spieltage, flexibles Essensfenster, Finale zuletzt, laufende Tabelle beim Wechsel schließen, Hallenansage direkt im Plan, getrenntes Beamer-Fenster, sechs Urkundenvorlagen, Endplatzierung und Druck verbessert, reduzierte Signalauswahl plus eigene Datei. Siehe Ergaenzung-V8.6.txt. Vor Aktualisierung Backup exportieren. Neue Versionen getrennt von bisherigen Dateien entpacken; Leitungs-PIN des neuen Servers verwenden.

NEU IN V8.5
WLAN: sechsstellige Einmalcodes (30 Minuten), QR, Bestätigung und Ablehnung; automatische Übernahme eindeutiger Meldungen. Countdown, bis zu drei Signale pro Ereignis, weitere Originaleffekte. Königsspiel, Spielverschiebung mit Prüfung, Siegerehrung und Urkunden. Siehe Ergaenzung-V8.5.txt. Vor Aktualisierung Backup exportieren. Bei neuem LAN-Ordner neue Server-PIN verwenden.

NEU IN V8.4 – TURNIERUHR UND ERGEBNISIMPORT
Die Turnieruhr befindet sich in der Leitungsansicht. Testlauf, manueller Countdown und Systemzeit nach Spielplan; Sprache und Ton separat für Beginn, Vorwarnung und Ende. Offline-Aufnahmen, Signalvorschau und eigene kurze Audiodateien. Bildschirm wach halten und Ton vor Ort testen. Unter Übertragung Ergebnis-/Bestätigungsdatei importieren wählen, nicht Datensicherung wiederherstellen. Details in Ergaenzung-V8.4.txt.

================================
Zwei Programme: Leitung und Spielbetrieb
Deutsch / Português (BR) / Français / English (GB)

NEU IN V8.3.2 – ERGEBNISFORMAT
- Satzfelder klar getrennt, Spirit-Beschriftungen kleiner. Badminton bis 3, Volleyball bis 5 Sätze, feste Sätze oder Gewinnsätze.
- Optionaler Halbzeitstand bei Minuten/Punkten; nur Endergebnis zählt. Beispiel 31 (15) : (11) 31. Ohne Halbzeitwerte keine Klammern.
- Beide Apps und LAN-Server gemeinsam aktualisieren.

NEU IN V8.3 – PLANUNG, MEHRERE TAGE, SPIRIT UND AIRDROP
- Planung in logischer Reihenfolge; Gruppen/Qualifikation direkt konfigurierbar.
- Unter „Schulbeispiel laden“ wahlweise ein eintägiges oder dreitägiges Beispiel.
- Sportabhängige, frei auswählbare Spirit-Kriterien vor Erstellung des Plans.
- AirDrop/Teilen für Zugänge, Meldungen und Bestätigungssammlungen. JSON-Fallback.
- GitHub, lokaler WLAN-Server und Offline-Dateiübertragung weiterhin verfügbar.
- Details und Hinweise in Ergaenzung-V8.3.txt. Alte Anleitung weiterhin gültig,
  soweit das Update die dort beschriebene Bedienung nicht ändert.

NEU IN V8.2 – SPIELNUMMERN UND HALLENANSAGEN
- Fortlaufende Spielnummern in Spielplan, Ergebniseingabe, Spielbetrieb,
  Meldungen, Live-Ansicht und Export. Freigegebene Nummern bleiben bei Zeit-
  und Feldänderungen stabil. Weitere Phasen erhalten neue Nummern.
- * markiert eine vorläufige Vorschau. Sieger-/Verlierer-Verweise antippen.
- Hallenansagen direkt über Spielplan/Ergebnisse eintragen verfügbar,
  unabhängig vom Organisationsteam. Beispiel:
  Feld 1: Spiel 37 – 9A gegen 10B (Spiel um Platz 3). Schiedsrichter: 12A.
- Vor der Aktualisierung JSON-Backup exportieren. Beide Apps aktualisieren.
  Alte Zugangspläne erneut abrufen/importieren. Vollständiges Paket ersetzen.
- Siehe Ergänzung in vier Sprachen und Hilfe in der App.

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

DATEN UND WECHSEL VON V6/V7/V8.0
Sichern Sie vor Versionswechsel die vollständigen JSON-Daten in der Leitung.
Daten liegen im LocalStorage des jeweiligen Browsers und der jeweiligen
Web-Adresse; neues Repository/anderes Gerät bedeutet getrennte Speicherung.
In V8.2 über "Mehr" > "Archiv"/"Datensicherung" importieren. V6-Backups
werden unterstützt; bei älteren Presidents-Cup-Plänen bleibt deren alter
Platzierungsmodus erhalten. PDF und CSV sind Auswertungen, kein Backup.
Gast-Zugänge sind keine zentralen Backups. Keine privaten Daten öffentlich
auf GitHub hochladen. Getrennte App-Oberflächen sind keine Sicherheitsgrenze.

NEU IN V8.1 – TURNIER FLEXIBEL FORTSETZEN
=========================================
- Im Spielplan und in der Ergebniseingabe bleibt die Leiste mit aktueller
  Phase, laufender Tabelle und Turnierverlauf anpassen sichtbar.
- Auch während einer laufenden Schweizer Runde ist die Tabelle einsehbar.
  Die vollständigen Mannschafts-/Herkunftswertungen und PDF-Ausgabe finden
  Sie unter Ergebnisse. Freilose werden ausdrücklich gekennzeichnet.
- Nach Abschluss der aktuellen Phase: Turnierverlauf anpassen. Das tatsächliche
  Phasenende im Zeitfeld eintragen (vorbelegt mit dem geplanten Ende).
  Beispiel: Hat die letzte Partie um 10:30 statt 10:45 geendet, 10:30 wählen.
  So kann die frei gewordene Zeit für weitere Spiele genutzt werden.
  Die Siegerehrung bleibt in der verfügbaren Zeit reserviert.
- Je nach Turnierstand stehen zur Wahl: geplanten Verlauf fortsetzen,
  Tabelle als Ergebnis übernehmen, zusätzliche Schweizer Runden,
  Platzierungsspiele, Halbfinale/Überkreuz, leistungsabhängige Ligen,
  weitere Begegnungen mit ausgewählten Gegnern, Rückrunde sowie freiwillige
  Freundschafts-/Ausgleichsspiele. Letztere zählen zur Spielzeit, aber nicht
  zur offiziellen Rangliste. Nicht jede Option ist in jeder Phase sinnvoll.
- Bei neuen Begegnungen: Herkunft und Wiederholung getrennt einstellen:
  Nein / Nur wenn keine geeignete Alternative / Ja.
  Die mittlere Option ist jeweils die Voreinstellung. Notwendige Ausnahmen
  werden in der Vorschau genannt; ein Nein bleibt ein verbindliches Verbot.
- Vorschau berechnen, zusätzliche Spiele/Minuten, Spiele je Team, erwartetes
  Turnierende und Ausnahmen prüfen. Erst danach verbindlich freigeben.
  Bei Schweizer Runden werden +1, +2 und +3 Runden verglichen. Eine nicht
  passende Variante kann mit kürzerer Spielzeit neu berechnet werden.
  Eine Zeitüberschreitung wird nicht stillschweigend freigegeben.
- Bei ungerader Mannschaftszahl: Dreier- oder Fünfergruppe vergleichen.
  Beispiel 11 Teams: Halbfinals um Platz 1–4, Überkreuz um 5–8, Dreiergruppe
  um 9–11. Alternative: Halbfinals und ein Fünferblock im hinteren Bereich
  mit den übrigen Zweier-/Viererblöcken. Die Vorschau zeigt die tatsächlichen
  Blöcke. Bei Platzierungsgruppen können schon gespielte direkte Begegnungen
  übernommen werden (nur das jeweils letzte direkte Ergebnis, einmal).
  Es werden dann nur noch fehlende Paarungen angesetzt. Die ursprünglichen
  Ergebnisse bleiben erhalten; Gleichstände werden nach der bisherigen
  Qualifikationsreihenfolge aufgelöst. Vor Freigabe prüfen, ob dieses Verfahren
  für das jeweilige Turnier geeignet ist. Bereits freigegebene Begegnungen
  werden nicht automatisch durch ein anderes Platzierungsformat ersetzt.
- Für die Fortsetzung wird die verbleibende Zeit ab dem bestätigten
  Phasenende berechnet. Die ursprünglichen Uhrzeiten erledigter Spiele
  bleiben im Plan; Prognosen künftiger Paarungen sind mögliche Szenarien.
- Im Ergebnisdialog: Tab / Umschalt+Tab zwischen Eingaben, Enter speichern,
  Esc schließen. Optional direkt nächste offene Partie nach dem Speichern.
  Bei Entscheidungsspielen muss ein eindeutiger Sieger feststehen.
- Übereinstimmende Meldungen automatisch übernehmen ist bei neuen Turnieren
  voreingestellt. Bereits bewusst gespeicherte Einstellungen bleiben gültig.
  Widersprüchliche Meldungen werden bei der Begegnung angezeigt, mit direktem
  Zugang zu den eingegangenen Meldungen. Bei bereits bestätigten Ergebnissen
  wird ein späterer Widerspruch nicht automatisch überschrieben.
- WLAN-Status zeigt die letzte erfolgreiche Synchronisierung oder einen
  Verbindungsfehler. Eine fehlende Bestätigung lässt die Meldung im Ausgang.
- Die Bedienungshilfe enthält die neuen Funktionen in vier Sprachen.

UPDATE VON V8.0
================
Vorher vollständiges JSON-Backup exportieren. Der Export ist eine lokale
Datei (Downloads bzw. gewählter Speicherort), kein Upload zu GitHub.
Kontrollieren, dass die Datei vorhanden ist, und sicher aufbewahren.
GitHub: alle Dateien des jeweils passenden ZIPs auf derselben Repository-
Adresse ersetzen, online neu laden, Version unten kontrollieren und
Offline-Test durchführen. Daten sind an Browser und Web-Adresse gebunden.
LAN: ZIP in einen eigenen neuen Ordner entpacken; der Server-Datenspeicher
wird nicht automatisch aus dem alten Ordner übertragen. Zentrale Sicherung
bei Bedarf importieren, Plan neu veröffentlichen und Zugänge erneut prüfen.
Alten Server vorher beenden. V8.0-ZIP und Sicherung zunächst behalten.

ANDROID ALS WLAN-SERVER (LENOVO TABLET)
======================================
Termux und Python müssen bereits installiert sein. Auf dem privaten
Tablet die neue ZIP-Datei in Downloads speichern. Einmalig, falls noch
nicht eingerichtet: termux-setup-storage (Speicherzugriff erlauben).
Dann in Termux:
  python -m zipfile -e ~/storage/downloads/Turnierstudio-V8.2-PWA-LAN.zip ~/Turnierstudio82
  cd ~/Turnierstudio82
  python server.py
Falls der Download anders benannt ist, den tatsächlichen Namen einsetzen.
Terminal zeigt PIN und lokale URL. WLAN-IP des Lenovo in den Android-
Netzwerkeinstellungen ermitteln; diese kann sich ändern. Auf dem Lenovo
funktioniert http://127.0.0.1:8080/index.html. Andere Geräte im gleichen
vertrauenswürdigen WLAN nutzen http://<Lenovo-IP>:8080/index.html (Leitung)
bzw. http://<Lenovo-IP>:8080/spielbetrieb/index.html (Teams/Felder).
Die Leitungs-PIN nicht an Teams verteilen. Plan veröffentlichen und
Zugänge individuell verteilen. Termux im Betrieb offen halten, ausreichende
Stromversorgung sicherstellen, bei privatem Tablet nötigenfalls Androids
Akku-Optimierung für Termux prüfen. Vor dem Sporttag auch mit gesperrtem
Bildschirm und mehreren Geräten testen. Strg+C beendet den Server.
Kein Internet und keine SIM nötig. Kein öffentliches Freifunk als
vertrauenswürdiges lokales HTTP-Netz voraussetzen; bevorzugt privaten,
abgeschotteten Router nutzen. Keine Portweiterleitung ins Internet.
Bei Schulgeräten IT-Vorgaben beachten; gesperrte Firewall-/Kamera- oder
Home-Bildschirm-Funktionen nicht umgehen. Wenn das Home-Symbol nicht startet,
wie bisher Safari verwenden und Offline-Funktion vorher testen.
Die LAN-Verbindung muss weiterhin verfügbar sein, um direkt zu synchronisieren.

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
