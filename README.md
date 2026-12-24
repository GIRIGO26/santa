# Schneeball-Gruß

Ein Weihnachtsgruß als kleine Geschichte im Browser: Die Schachtel wirft einen Schneeball auf den Bildschirm,
dann folgt eine Schneeballschlacht gegen das Team und am Ende der Gruß.

Adresse: https://www.santa.leia-ai.de/

Die Adresse ohne Zusatz öffnet die Angebotsseite. Jeder Link mit Firma, Namen oder Schalter öffnet den Gruß.

## Der Link

| Was | Link |
|---|---|
| Standard-Firma, Name des Empfängers | `https://www.santa.leia-ai.de/#Anna-Becker` |
| Andere Firma, Name des Empfängers | `https://www.santa.leia-ai.de/?beispiel#Anna-Becker` |
| Standard-Firma, ohne Namen | `https://www.santa.leia-ai.de/?gruss` |

- Hinter `?` steht der Name der Firmen-Datei, hinter `#` der Empfänger.
- Ein Bindestrich ist ein Leerzeichen: `#Anna-Becker` wird zu „Anna Becker“.
- Zwei Bindestriche sind ein echter Bindestrich: `#Anna--Lena-Becker` wird zu „Anna-Lena Becker“.
- Ohne Namen bleibt der Gruß allgemein.
- Das Wort `gruss` ist kein Name für eine Firmen-Datei: Es steht für den Gruß ohne Firma und ohne Namen.
- Am Computer zeigt der Gruß unten links einen QR-Code „Auf dem Handy spielen“. Er führt auf denselben Gruß,
  mit Firma und Namen.

## Verkaufen

| Was | Link |
|---|---|
| Vorschau mit eigenem Preis für Platz 1 | `https://www.santa.leia-ai.de/?marke=Müller+GmbH&farbe=7a1422&preis=Ein+Abendessen+mit+dem+Chef#Thomas-Müller` |
| Seite zum Gruß: beschreibt, was er macht (nichts zu bestellen) | `https://www.santa.leia-ai.de/angebot/` |
| Vorschau für eine Firma, ohne Datei (mit Beispiel-Bestenliste) | `https://www.santa.leia-ai.de/?marke=Müller+GmbH&farbe=7a1422#Thomas-Müller` |
| Viele Vorschau-Links, fertige Nachrichten und Erinnerungen aus einer Liste | `https://www.santa.leia-ai.de/akquise/` |
| Linkliste für einen Kunden (Namen hinein, persönliche Links heraus, QR-Code) | `https://www.santa.leia-ai.de/links/?beispiel` |

- Die Seite unter `angebot/` beschreibt nur noch, was der Gruß macht. Der QR-Code öffnet als Beispiel den Gruß
  von GIRI (`?giri`). Ohne `seite` in `angebot.json` zeigen die Grüße keinen Link mehr zur Seite.
- Eine Vorschau trägt an der Ecke des Logos dauerhaft das Wort „Vorschau“ und zeigt statt eines Logos einen
  Schriftzug mit dem Anfangsbuchstaben der Firma.
- Jede Vorschau zeigt die Bestenliste, als Beispiel mit erfundenen Namen. `&preis=Text` nennt, was Platz 1
  gewinnt; ohne das steht ein erfundener Preis da, gekennzeichnet als „zum Beispiel“. `&liste=0` lässt sie weg.
- Die Liste im Akquise-Werkzeug: eine Zeile pro Firma, `Firma; Farbe; Empfänger; E-Mail; Telefon` (Firma und
  Empfänger müssen dastehen: Ohne den Namen des Empfängers gibt es keinen Link). Sie bleibt im Browser. Fremde
  Firmen erst anrufen: Werbung per E-Mail ist nur erlaubt, wenn der Empfänger vorher zugestimmt hat.
- Die erste Nachricht überreicht die Vorschau und bleibt kurz: vier Punkte dazu, was die Kunden erleben (der
  vierte ist der Wettbewerb, mit Beispielen für den Gewinn), „einmalig ab 290 € netto“, „zahlen erst, wenn er
  gefällt“, der Bestellschluss und eine Frage, auf die ein „Ja“ genügt. Preisliste und Partner-Paket stehen auf
  der Angebotsseite. Unter dem Namen des Absenders steht die Signatur.
- Ein Link kann Zeilen für die Liste, Absender und Signatur ins Werkzeug mitbringen:
  `.../akquise/#anrede=sie&absender=...&signatur=...&liste=...`. Was hinter dem „#“ steht,
  erreicht keinen Server. Das Werkzeug fragt, bevor es etwas übernimmt; was in der Liste steht, bleibt.
  Mit `&schritt=erinnerung` gelten die Firmen des Links als angeschrieben, und die Liste öffnet die Erinnerung;
  ihr Text nennt auch den Link zur ruhigen Version (Platzhalter `{ruhig}`).
- Eine verschickte Vorschau zählt je Firma mit, ob sie geöffnet, ausgepackt und eine Runde zu Ende gespielt
  wurde. Der Server erfährt dabei nur den Firmennamen aus dem Link und den Schritt. Nicht gezählt werden echte
  Grüße, Vorschauen von der Angebotsseite, das Gerät mit der eigenen Liste im Akquise-Werkzeug und Programme,
  die den Link öffnen. Das Akquise-Werkzeug zeigt die Zähler, wenn es einmal mit
  `.../akquise/#zaehler=<Schlüssel>` geöffnet wurde. Die Tabelle dazu:
  `supabase/migrations/20261203120000_vorschau_zaehlen.sql` (im SQL Editor von Supabase einfügen und ausführen).
- Soll unter jedem Gruß ein Link zum Angebot stehen, eine Datei `angebot.json` neben `index.html` anlegen:
  `{ "seite": "https://..." }`. Eine Firma schaltet ihn mit `"werbung": false` in ihrer Datei ab.
- Wem die Schlacht zu hektisch ist: `&tempo=ruhig` am Link (Vorschau oder echter Gruß) oder `"tempo": "ruhig"` in der
  Firmen-Datei. Dann läuft sie langsamer, mit mehr Hinweisen und ohne Endspurt. Ohne den Wunsch ändert sich nichts.

## Das Spiel

- **Vorstellung:** Wer zum ersten Mal da ist, lernt die drei Schneemänner kennen, bevor es losgeht. Das dauert
  knapp zehn Sekunden und lässt sich überspringen. Die erste Schlacht wartet dann auf den ersten Treffer.
- **Drei Typen:** der Chef mit Zylinder in der Schachtel (zählt dreifach), ein langer Dünner mit Brille und
  Ohrenschützern, ein kleiner Runder mit Blecheimer auf dem Kopf.
- **Lange Nase:** Jeder Treffer lässt die Karotte wachsen, der dritte gibt Bonus.
- **Revanche:** Wer den Spieler trifft, plustert sich auf. Der Gegentreffer gibt Bonus.
- **Serie:** Treffer in Folge werden gezählt („Läuft!“, „Schneesturm!“, „Lawine!“). Mit jeder Stufe werden die
  Schneebälle größer und golden, die Treffer wuchtiger, der Raum wärmer.
- **Mitgenommen:** Mit jedem Treffer rutscht der Hut weiter, Schneeklumpen bleiben kleben.
- **Runden:** 40 Sekunden, bis zu drei Sterne. Ein Stern reicht für die nächste Runde.
- **Freischaltungen:** Runde 2 bringt die Schneeschaufel, Runde 3 den Farbeimer in der Firmenfarbe, Runde 4
  den Zimtstern für doppelte Punkte. Das Spielzeug fliegt aus der Schachtel und wird angetippt.
- **Rekord:** Runde und Rekord merkt sich der Browser des Empfängers, getrennt je Firma.

Zum Vorführen gibt es zwei Zusätze im Link. Sie sind zum Zeigen gedacht, nicht zum Verschicken:

| Was | Link |
|---|---|
| Wieder bei Runde 1 beginnen, Rekord löschen | `https://www.santa.leia-ai.de/?neu#Anna-Becker` |
| Direkt in eine Runde springen | `https://www.santa.leia-ai.de/?runde=4#Anna-Becker` |
| Andere Firma, von vorn | `https://www.santa.leia-ai.de/?beispiel&neu#Anna-Becker` |

## Eine neue Firma anlegen

Dafür muss nichts neu gebaut werden. Es braucht zwei Dateien im Ordner `firmen`:

1. **Logo hochladen.** Im Ordner `firmen` auf „Add file“ und „Upload files“ klicken. Am besten SVG oder PNG mit
   durchsichtigem Hintergrund. Dateiname klein und ohne Leerzeichen, zum Beispiel `mueller-logo.svg`.
2. **Firmen-Datei anlegen.** `firmen/beispiel.json` öffnen, den Inhalt kopieren, im Ordner `firmen` auf
   „Add file“ und „Create new file“ klicken, als `mueller.json` speichern und anpassen.
3. **Etwa eine Minute warten.** Dann läuft die Firma unter `https://www.santa.leia-ai.de/?mueller#Anna-Becker`.

### Was in der Firmen-Datei steht

```json
{
  "firma": "Müller GmbH",
  "logo": "mueller-logo.svg",
  "farbe": "#7a1422",
  "team": [
    { "name": "Thomas", "rolle": "Chef" },
    { "name": "Sabine", "rolle": "Vertrieb" },
    { "name": "Emre", "rolle": "Service" }
  ],
  "titel": "Frohe Weihnachten",
  "text": "Guten Tag {name},\n\nvielen Dank für die gute Zusammenarbeit.",
  "unterschrift": "Ihr Team von Müller GmbH"
}
```

- `firma`: steht im Gruß und auf der Startkarte.
- `logo`: Dateiname des Logos im Ordner `firmen`. Es erscheint oben und in Gold auf der Kugel.
- `farbe`: Farbe von Schachtel, Schals, Kugel und Farbeimer als Farbwert mit `#`.
- `team`: bis zu drei Schneemänner. Der erste ist der Chef mit Zylinder, der zweite der Lange mit
  Ohrenschützern, der dritte der Runde mit Blecheimer. `rolle` darf leer sein.
- Der Chef trägt einen Schnurrbart. Ohne: `{ "name": "Claudia", "rolle": "Chefin", "bart": false }`.
- `text`: der Gruß. `{name}` steht für den Empfänger aus dem Link, `\n\n` beginnt einen neuen Absatz.
- `empfaenger`: was auf dem Geschenk steht, wenn der Link keinen Namen trägt (ein Link für alle), zum Beispiel
  `"unsere lieben Kunden"`. Ein Name im Link geht vor. Beginnt der Text mit einem Kleinbuchstaben, ruft der Gruß
  niemanden beim Namen („Erwischt!“ statt „Erwischt, Max!“). `{name}` im `text` würde ihn einsetzen: Für einen Link
  für alle den Text deshalb ohne `{name}` schreiben.
- `anlass`: `"neujahr"` macht aus dem Weihnachtsgruß einen Neujahrsgruß. Dann heißt der Tab „Neujahrsgruß von …“,
  und am Ende einer Runde ruft das Team „Waffenstillstand! Auf ein friedliches neues Jahr.“ Ohne den Eintrag bleibt
  es Weihnachten.
- Eigene Sprüche: `{ "name": "Karin", "rolle": "Chefin", "sprueche": ["Wo bleibt mein Angebot?"] }`.
- Bestenliste mit Preis: `"bestenliste": { "preis": "Platz 1 lädt der Chef zum Essen ein.", "bis": "2027-01-06" }`.
  Solange kein Server für die Liste eingerichtet ist, oder mit `"art": "beispiel"`, zeigt sie erfundene Namen
  und ist als „Beispiel“ gekennzeichnet. `"bedingungen": "https://..."` verlinkt die Teilnahmebedingungen.
- Zwei Fassungen, eine Liste: `"liste": "giri"` trägt eine zweite Fassung (zum Beispiel die englische) in die
  Bestenliste der Firma `giri` ein.
  Direkt unter der Punktzahl führt eine Zeile zur Liste („Platz 2 von 12: jetzt eintragen“): Ein Tipp darauf
  bringt auf dem Handy die Liste und das Feld zum Eintragen ins Bild.
- Was fehlt, wird aus der Standard-Firma übernommen.

### Die Standard-Firma ändern

Die Firma ohne `?` im Link steht in `firmen/standard.json`. Diese Datei bearbeiten und speichern.

## Werkstatt

Unter https://www.santa.leia-ai.de/werkstatt/ lassen sich Logo, Farbe, Team und Texte ausprobieren
(„Anpassen“ oben rechts). „Als Firmen-Datei zeigen“ gibt die Einstellungen als fertige Firmen-Datei aus.
Das Logo selbst muss trotzdem in den Ordner `firmen` hochgeladen werden.

## Auf dem Tisch

Auf dem Handy ist „Jetzt auf dem Tisch auspacken“ der Hauptknopf, darunter steht „Auf dem Handy auspacken“.
Der Hauptknopf öffnet die Kamera (Kamera und Bewegungssensor erlauben) und packt dann von selbst aus. Das
Geschenk steht fest im Raum: Das Handy lässt sich schwenken, bis die Szene fast aus dem Bild ist, und erst wer
sich weiter wegdreht, zieht sie mit. Ohne Kamera-Erlaubnis geht es normal weiter.

Die Angebotsseite zeigt das in einem kurzen Film (`angebot/bilder/tisch.mp4`). Er ist aus dem Gruß im
Tischmodus aufgenommen, der Schreibtisch darin ist nachgebaut. Eine echte Bildschirmaufnahme vom Handy kann
ihn ersetzen: gleiche Dateinamen (`tisch.mp4`, `tisch.jpg`), 480 Punkte breit, Seitenverhältnis 390 zu 844.
