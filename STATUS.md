# ShapeX · Technischer Entwicklungsbericht

22. Dezember 2026 · Auftrag 2.0 · Stand für interne Prüfung · **keine Freigabe für Beta oder Veröffentlichung**

## 1. Gesicherter Ausgangsstand

GitHub hatte vor Arbeitsbeginn zwei Branches. Beide Dateibäume wurden rekursiv und ohne abgeschnittene Ergebnisse gelesen. [Dateien, Git-Prüfsummen und Funktionsvergleich](DATEIEN.md) enthält die 29 Einträge aus main und die 12 aus demo-modular. Acht Dateien stimmen branchübergreifend überein. Die unterschiedlichen Dateien sind index.html, base.css, core.js und premium.js.

| Ursprung | Stand (UTC) | Wiederherstellungspunkt |
|---|---|---|
| main | 21.12.2026, 08:56:57 | backup/shapex-20261222-main · 6652d686eaf642898e552be9e7c510b0c11dccd4 |
| demo-modular | 20.12.2026, 02:13:19 | backup/shapex-20261222-demo-modular · 0a2f86d45f96b5e30393e8345e352b7f543d0e70 |

Die Backup-Branches referenzieren die vollständigen Ausgangscommits samt erreichbarer Historie. Nach Anlage wurden die Ziel-IDs zurückgelesen. Für den lokalen Wiederherstellungstest wurden alle 41 Einträge gegen die Git-Blob-IDs geprüft, archiviert, in ein separates Verzeichnis entpackt und beide Ordner ohne Differenz verglichen. Das Arbeitsarchiv ist temporär. Die dauerhaften Branches liegen im gleichen GitHub-Konto. Ein unabhängiges Langzeitarchiv, GitHub-Einstellungen und Datenbanksicherungen sind damit nicht abgedeckt.

**Versionsentscheidung.** Der letzte main-Commit ergänzt offline55.js. demo55.html hat 184.804 Bytes und 140 benannte Funktionen. index.html ist eine eigenständige ältere Endlosfassung mit 71 benannten Funktionen. Wer den Projektpfad ohne Dateiname aufruft, testet unter üblicher statischer Auslieferung die ältere Datei. Die tatsächliche Konfiguration des produktiven Hostings wurde nicht geändert. Die Modulvariante nutzt document.write und eine andere Level-Engine. Keine der historischen Demos auf den neuen Stand kopieren.

**Separater Bestand außerhalb des GitHub-Baums.** Im Arbeitsbereich liegen ältere Erzeugerskripte und Tests sowie ein separater Ranglisten-Worker mit SQL-Migrationen. Seine lokale Fassung prüft Zugfolgen für Tages- und Wochenwettbewerbe. Ein lokaler Entwurf 56 mit Levelgenerator, Liga, Cloud, Aufgaben und Dialogen ist kein fertiger GitHub-Stand. Er enthält auch einen Pass und abweichende Testangebote. Diese Teile bleiben außerhalb der Alpha. Der Worker, seine Datenbank und sein Hosting wurden nicht verändert. Eine Serverkopie im Arbeitsbereich belegt keinen bestimmten produktiven Serverstand.

## 2. Anforderungsmatrix zum Ausgangsstand

V = Bereits vorhanden · T = Teilweise vorhanden · F = Fehlerhaft gegenüber Auftrag 2.0 · N = Noch nicht vorhanden · O = Technisch oder rechtlich offen. Die Kürzel beziehen sich auf die jeweils folgenden Teilanforderungen. Maßgeblich ist Demo 55. Ältere und externe Implementierungen sind ausdrücklich gekennzeichnet. Ein Codefund ist kein Gerätetest. Fortschritte nach der Sicherung stehen in Abschnitt 4.

| Nr. | Teilanforderungen und Befund | Prüfstelle oder Abhängigkeit |
|---|---|---|
| 01 | V Git-Versionen. T gemeinsame Funktionen. N vollständiger Abgleich, eigener Arbeitsbranch und Rückkehrtest vor dieser Prüfung. O Kosten- und Releasefreigabe bleibt beim Betreiber. | Git-Bäume, Abschnitt 1 |
| 02 | F alter Name und Wortzeichen. N gespiegeltes P, Energie-X, Slogan, durchgängige Palette und Store-Medien. T Übernahme alter Speicherstände. O Markenfreigabe. | h1, gameLogo, shareChallenge, load |
| 03 | V lokales 8×8-Spiel, Tipp- und Ziehsteuerung, Kollision, gleichzeitiges Räumen, natürliche Niederlage, gewichtete Formen, unabhängige Auswahl ohne Zahlungsdaten. T Lösungssuche mit Budget, Ausweichpfad, kleine Formen, Wiederholungen, reproduzierbare Turniere. F Vorschau wird bei unpassendem Folgezustand ausgetauscht. | fits, choices, candidate, solvable, makeTray, move, peek |
| 04 | T fließende Gewichtung. F Maximum bei 500.000 und acht grafische Stufen. N konsistente sieben Schwellen. | levelFactor, stages55 |
| 05 | V Block-, Linien-, Gruppen-, Serien-, Evolutions- und Leerungsbonus, Ende nach zwei Fehlzügen, direkte Helferleerungen ohne Punkte. F ab sechs Linien über ×3. T animierte Begriffe und Übersetzung, Balanceprüfung. | linePoints, updateSeries, move, celebrate |
| 06 | V lokaler Bestwert, Zeit, Runden, Linien, größte Combo, perfekte Leerungen. T Turnierbestwerte und Aufgabenperioden. N klassischer Bestwert, Together, Helferzähler, vollständige Wochen-, Einnahmen-, Design- und Abenteuerstatistik. | normalize, finish, profileOpen, memo |
| 07 | V Endlos ohne Zeit-, Leben- oder Energielimit, Fortsetzen, Neustart, lokales Speichern. T Offline-Cache für genau eine Seite. F simulierte Rettung per Klick, drei lokale Versuche ohne Videoprüfung. | startPlay, gameOver, rescueRun, offline55.js |
| 08 | N spielbare 500-Level-Kampagne, sieben Bereiche, Sternverbesserung, Meilensteine und Prüfpfade in Demo 55. T ältere Levelvariante in core.js bis 5.000, lokaler 56-Entwurf mit 500 Plätzen. | goal, eventWin, puzzle56 |
| 09 | T frühere Monatsvariante mit 50 Levels in core.js und monatlicher Belohnung, in Demo 55 nur Linienaufgabe. F alte Prämien bei 10/20/30/40/50. N freigegebene Vorlagen, Abzeichen, serverseitige Einmalzahlung. | eventState, eventWin, refreshTasks |
| 10 | N gemeinsame Online-Runden, zwei Identitäten, fünf aktive Spiele, beschränkte Links, geteiltes Feld, Vorschau, Trio-Wechsel, Konfliktschutz, Wiederverbindung, getrennte Guthaben, Rang und Karten. Ein geteilter Punktelink startet keine gemeinsame Runde. | shareChallenge, Server erforderlich |
| 11 | V gleiche Startfelder und Figuren je Kennung, keine Hilfen, kostenlose Tages- und Wochenpartien, lokaler Bestversuch. T externer Zugnachweis, Zeitfenster ab 03 Uhr Belgrad. N Monat, drei Versuche je Tag und Turnier, Mindestleistung, Zugvergleich, geteilte Preise und einmalige Auszahlung. | period, eventStart, eventStep, Worker standings |
| 12 | V lokale und regionale Filter, freiwilliges Land ohne GPS. T externe Turnierliste. F lokale Ansicht ohne Länderfilter ist keine verifizierte Weltrangliste. N Freunde, klassisch und Together als eigene Listen. | openRanks, showScope, currentRegion |
| 13 | F fester lokaler Tagesgewinn und Demo-Verdopplung. N unabhängige Ziehungen, Gewichte, Betragsbänder, Typwahl, Dublettenregel, überspringbarer Streifen, Serverzeit und transaktionssichere Gutschrift. O bezahltes Zufallsangebot gesperrt. | claimGift, rewardVideo, Backend |
| 14 | V eine lokale Währung, Bestandsprüfung vor Käufen, kein Transfer oder Auszahlung. F Start mit 150 und ohne gewünschte Helfer. N kontogebundene Einmaligkeit und vollständige Langzeitsimulation. | normalize, shopDraw |
| 15 | V Bombe 3×3 und Blitz mit Auswahl und Bestätigung. Blitz entfernt alle belegten Felder genau einer horizontalen Reihe oder vertikalen Spalte. V Rücknahme eines Zugs. F Preise, Tausch aller Restfiguren, Drehdialog. N eigene Komplettleerung. T Schutz vor Doppelerträgen. | ability, fireBomb, rotations, undoMove |
| 16 | F fünf alte Vorschaupakete. N sechs garantierte Produkte, regionale Preise und Belegprüfung. V keine Kartendatenerfassung. | shopDraw |
| 17 | T lokaler Premium-Lichteffekt. N Starter-, Booster-, Design- und Pro-Angebote, Besitzprüfung, Wochenlimit, Werbefreiheit und Abonnement mit dauerhaften Rechten. O Storefreigabe, Kollektionen und Nutzerbasis. | vip, Shop, Storeadapter |
| 18 | V keine automatischen Unterbrechungen oder Banner. F Klicksimulation ohne verifizierten Abschluss. N acht serverbegrenzte Plätze, Wiederherstellung, spätere Doppelbedingung für automatische Werbung. O Anbieter und Auszahlung. | offerVideo, completeRescue |
| 19 | T Farbpaletten, Muster, Leuchten und drei Sonderangebote. F keine verbindliche Preis- und Seltenheitsstruktur. N unabhängige 25 × 25 Auswahl, gestaffelte Effekte und Royal-Gold-Restpreis. | themes, artFor, tint, shopDraw |
| 20 | F unlocked gibt immer wahr zurück, Album zählt verfügbare Testdesigns. N sieben geschützte Erfolge, Besitzfortschritt und getrennte Sammlungen. T frühere monatliche Designs. | unlocked, openAlbum, expandMilestones |
| 21 | N zwölf wiederkehrende saisonale Kollektionen und persistente Erwerbsrechte. | Katalog und Inventar |
| 22 | T eine Aufgabe je Tag, Woche und Monat, lokale Erledigt-Markierung. F zehn Coins je 100.000 statt vereinbarter Staffel. N drei Tages- und Wochenaufgaben, Austausch, gemeinsames Meilensteinbuch und klassische Million. | refreshTasks, award, move |
| 23 | V Start oder Fortsetzen mit einem Klick, Profil, Einstellungen und Rekord. T separate Dialoge, Ergebnisse mit Punkten, Linien, Rekord, Teilen, Neustart und Menü. N fünf Hauptbereiche, Einführung, größte Rundencombo und Rundeneinnahmen im Ergebnis. | homeInfo, gameOver, hub |
| 24 | T Helfer, Sonderdesigns, Preisanzeige, Fehlbetrag und Aktivierung. N sieben Bereiche, Filter, Favoriten, Sortierung, Kombivorschau, günstigstes ausreichendes Paket, kostenlose Alternativen und getrennte Kaufbestätigungen. | shopDraw, openAlbum |
| 25 | T Stufenleiste, Teilchen, reduzierte Bewegung per Systemoption. F zusätzliche 25.000er-Stufe und erzwungene Effektwerte beim Laden. N Grafikauswahl und Energiesparmodus. | journey, reduced, normalize |
| 26 | V synthetische Musik, Ton- und Vibrationsschalter, Hintergrundbehandlung. T Aktionsklänge. N drei Musikbereiche, getrennte Pegel und vollständige Effektliste. O Rechteprüfung vor Vertrieb. | startMusic, feedback, visibilitychange |
| 27 | V 23 Sprachoptionen einschließlich Deutsch und Albanisch, manueller Wechsel ohne Neustart, Zahlen und RTL für ar/fa/ur. F gemischte Sprachen durch Rückfälle, Eurotexte fest codiert. T reduzierte Bewegung, Symbole. N automatische Auswahl, Kontrast-, Farbseh-, Größen- und Linkshänderoptionen. | languageRows, phrases, setLanguage |
| 28 | N fünf freiwillige Kategorien, Tagesgrenze und deduplizierte Zugmeldungen. V keine Kauf-Pushs. | Benachrichtigungsdienst |
| 29 | T lokaler Endlosmodus, Speicher, Musik und Inventar, Cache nach Erstabruf. F lokale Werbesimulation und offline spielbare Wettbewerbe. N gerätegebundenes Budget, Offline-Abenteuer und Online-Sperren für verifizierte Vorgänge. | offline55.js, startEvent, load |
| 30 | V Gastspiel ohne Pflichtkonto, Versionsleser, automatische Speicherung. T Tab-Konfliktwarnung, getrennte Schlüssel für Profilbild, Rang und Turniere. N Apple, Google, E-Mail, Gastübertragung, Cloud, Export, Löschung und Transaktionsabgleich. | load, save, storage, separater Entwurf cloud56 |
| 31 | V HTML/CSS/JS ohne kostenpflichtige Spiellogik. T ältere Module und lokaler Worker. N gemeinsam versionierter Kern für Client und Server, native Pakete, austauschbare Dienstadapter. O Anbieterwahl. | DATEIEN.md |
| 32 | V HTTPS-Ziel und lokale Profilbilder, Turnierübertragung ohne Foto. T Zugprüfung und Pseudonym. N serverseitiges Transaktionsbuch für Geld, Werbung, Empfehlungen, Limits und Rechte. O Sicherheits-, Einwilligungs-, Alters-, Lösch- und Datenschutzprüfung. | askPost, Worker, Konten |
| 33 | N geschützte Administration, Rollen, zweiter Faktor, Auditlog, Besucher-, Bindungs-, Spiel-, Wirtschafts-, Marketing-, Technik- und Finanzkennzahlen, Zeitfilter, CSV/Excel, Konfigurationshistorie und Warnungen. | Ereignisschema und Berechtigungen zuerst |
| 34 | T Git-Historie. N getrennte Notschalter, Umgebungstrennung, tägliche DB-Kopien, laufendes Journal, Konfigurationssicherung, 30-Tage-Aufbewahrung und monatliche Wiederherstellungsprobe. | Betriebskonzept |
| 35 | T teilbare Rekordgrafik und Ziel-Link. N vollständige Kartenfelder, Monats-, Sieger- und Duo-Karten, qualifizierte Empfehlungen mit Monatslimit und Missbrauchsschutz, Kampagnenzuordnung. O Marketingfreigabe. | shareChallenge |
| 36 | T kostenlose Demo ohne echte Abrechnung. F sichtbare Euro- und Testvideoangebote. O Geschäftskonto, Auszahlungsweg, Steuerstatus, Store- und Werbeverträge sind nicht durch Quellcode belegbar. | Betreiber- und Anbieternachweise |
| 37 | O Zielwerte sind Planannahmen. N reale Kohorten-, Kosten-, Erstattungs- und Ergebnismessung. V keine automatischen Marketingausgaben. | Erst nach Telemetrie und realen Daten bewerten |
| 38 | T kleine statische HTML-Datei, lokale Effekte. O Start, Menüs, Eingabe, Energie, Speicher, FPS, Downloadgröße mobiler Builds und Animationsgrenzen im Geräteprofil. | Browser- und Hardwaremessung |
| 39 | N versionierte Testreihe im Ausgangsrepository. T externe Skripte zu einzelnen Demos. O reale Geräte, Zahlung, Werbung und komplette Ende-zu-Ende-Prüfung. | Abschnitt 4 |
| 40 | N kontrollierte Versuche mit Menü, Einführung, Shop, Karten und Dauer. V keine differenzierten Kaufpreise oder umsatzgesteuerte Schwierigkeit im Spielkern. | Erst bei belastbarer Datengrundlage |
| 41 | T Phasenplan vorgegeben, Umsetzung siehe Abschnitt 5. | Abhängigkeiten beachten |
| 42 | T Browser-Demo. N nachgewiesene Testkohorten, Android/iOS-Builds, lokalisierte Store-Texte, Screenshots und Video. O Veröffentlichungsfreigabe. | Keine Auslieferung dieses Branches |
| 43 | V ausgeschlossene Spielsysteme in Demo 55 nicht als aktive Systeme gefunden. Ein separater Entwurf enthält einen Pass und bleibt ausgeschlossen. Der optionale Bonus-Timer begrenzt keine Endlosrunde. | Abgrenzung der Spielvarianten |
| 44 | N einheitlicher Bericht im Ausgangsbaum. V hier für Bestandsaufnahme und bearbeitete Pakete nachgeführt. | Abschnitte 1, 4 und 5 |
| 45 | V Inventar, Abgleich, Rückkehrpunkte und Plan in diesem Branch. T Entwicklung begonnen. O vollständige Qualitätssicherung und Freigabe. | Abschnitt 5 |

## 3. Konflikte und verbindliche Arbeitsentscheidungen

- **Vorschau und Lösbarkeit.** Ein zukünftiges Feld hängt von Spielerzügen ab. Die Vorschau wird deshalb auf einem nachweisbar erreichbaren Anschlussfeld erzeugt. Sie bleibt identisch, selbst wenn ein anderer Zug den Weg versperrt. Findet die begrenzte Suche keinen Weg durch die Restgruppe, erscheint zunächst keine neue Vorschau. Für spätere UX eine klare übersetzte Erklärung ergänzen.
- **Wettbewerb und adaptive Figuren.** Gleiche Folgen haben im Wettbewerb Vorrang. Die alte Serverwertung bleibt bis zum periodengenauen Wechsel beider Seiten erhalten. Die lokale Reihenwertung deckelt ab fünf Linien. Die Formel für alte Turniere würde oberhalb fünf Linien abweichen.
- **Zeitfenster.** 03 Uhr Belgrad und exakt 24 bzw. 168 Stunden sind beim Zeitwechsel nicht immer gleichzeitig möglich. Vor Serverstart feste UTC-Zeitfenster und Anzeige in lokaler Zeit festlegen. Monatswechsel, Tageslimits und Einladungsgrenzen über dieselbe Serveruhr führen.
- **Klassischer Rekord.** Bei importierten laufenden Runden fehlt der Nachweis der Hilfsmittelfreiheit. Sie behalten ihren persönlichen Wert. Neue Runden zählen bis zur ersten Hilfe klassisch. Zu entscheiden bleibt, ob bei späterem Helfereinsatz auch der bis dahin erreichte Zwischenrekord entfallen soll. Globale Auszeichnungen erfordern eine getrennte Verifikation.
- **Doppelter Code.** Die HTML-Versionen sind historische Momentaufnahmen. Künftig nur einen Client pflegen. Den gemeinsam genutzten Regelteil aus move, clearLines, eventStart und eventStep vor dem nächsten Serverwechsel extrahieren und versionieren. Die Preislisten in shop.js, Demo-Shop und alten Dialogtexten nicht parallel fortschreiben. Die älteren Monats- und Abenteuerlogiken nicht als zweite Wallet übernehmen.
- **Prämien.** Die sieben Abenteuerprämien ergeben 1.575 Coins. Vor der Ablösung der alten Rekordzahlung muss ein Migrationsplan bereits gewährte Prämien berücksichtigen. Für geteilte Ränge fehlt die Regel für unteilbare Rest-Coins. Vor Turnierbeginn veröffentlichen. Die Anrechnung eines einzelnen Royal-Gold-Teils muss vor Verkauf eindeutig feststehen.
- **Werbung und Käufe.** Freiwillige Anzeigen dürfen gezielt als Hilfe gewählt werden. Unaufgeforderte Unterbrechungen während der Partie bleiben ausgeschlossen. Kein Videoersatz für fehlende Käufe. Vor echten Gutschriften stehen Beleg-, Wiederholungs-, Erstattungs- und Kontoprüfungen. Die Offline-Wallet darf nie als unkontrollierter Cloud-Gesamtstand übernommen werden.

## 4. Entwicklungsprotokoll und Messungen

### Phase 1 · Bestand und Rückkehrpunkte

Ausgang und gesicherte Version siehe Abschnitt 1. Spielcode unverändert. Neu sind die beiden Sicherungsreferenzen, der Arbeitsbranch dev/shapex-core-20261222 sowie DATEIEN.md und STATUS.md als Dokumentation des Abgleichs. Git-Direktzugriff scheiterte an der TLS-Verbindung. Der authentifizierte GitHub-Zugriff und alle Datei- und Archivprüfungen gelangen. Keine Zeitmessung der Sicherung. Keine Datenbank, Produktion oder Konten verändert. Freigabe für isolierte Kernarbeit.

### Phase 2 · Interne Alpha, erster Arbeitsstand d405fea

**Geändert** demo55.html. **Neu** offline-alpha.js, test-core.cjs, test-browser.cjs und ergänzend test-offline.cjs. Der Dateiname bleibt zur Begrenzung der Änderungen erhalten. Die interne Speicherfassung 56 unter shapex-alpha ist vom älteren Entwurf 56 getrennt. Sie liest Demo 55 und frühere Schlüssel und schreibt den Hauptspielstand getrennt. Bestehende Nullguthaben bleiben null. Das Sprachpräferenzfeld se-language wird weiterhin gemeinsam genutzt.

- Reproduzierbare Zufallsquelle für Tests, gewichtete Wiederholungen, mehr kleine Figuren auf dichten Feldern, sieben fließende Schwellen bis einschließlich einer Million. Die Eingabe-, Audio- und Zeichenroutinen bleiben im Bestand.
- Feste Vorschau, gedeckelte Mehrfachlinien, zweiter lokaler Bestwert, Combo-Bezeichnungen und automatische Sprachvorauswahl. Die alte Rekordzahl wird nicht neu berechnet.
- Drehen nimmt die erste passende weitere Orientierung. Wechsel ersetzt nach Auswahl genau eine Figur. Bombe und Blitz behalten Zielbestätigung. Komplettleerung bewahrt Sperrfelder, setzt die Serie zurück und erzeugt keine Punkte oder Perfect Clears. Rücknahme bleibt einmalig. Der Wechsel des gesamten Trios entfällt gemäß der neueren Einzelwahlvorgabe. Die explizite Niederlagen-Rücknahme mit neuem Trio bleibt erhalten.
- Helferbestand wird erst bei erfolgreichem Einsatz verbraucht. Der separate Inventarkauf kostet sofort Coins. Neue lokale Profile erhalten 1.000 Coins, Bombe, Blitz, Tausch und den klassischen Look. Serverseitige Einmaligkeit fehlt. Alte Demo-Angebote und simulierte Videoabschlüsse sind in dieser Alpha deaktiviert. Die älteren Dateien bleiben unangetastet.
- Weiterhin offen sind visuelles Branding außer Seitentitel, vollständige Übersetzungen, Verifikation eines kompletten hilfsmittelfreien Durchlaufs, Belegsystem, Tests des echten Speicherwechsels im Browser und der Einstieg über index.html. Der Alpha-Client ist kein Produktionsclient. Für Tests lokal mit eigenem Ursprung bereitstellen, damit der Service-Worker nicht den bisherigen Pfad belegt.

| Tatsächlich ausgeführte Prüfung | Ergebnis |
|---|---|
| Node.js 24.24.0, test-core.cjs | 10.000 Gruppen auf synthetischen 6×6-, 8×8- und 9×9-Feldern, alle sieben Schwellen, vollständige Suche mit den vorhandenen Kollisions- und Räumregeln. Kein unlösbares Trio im Stichprobensatz. Keine allgemeine Garantie für beliebige Sperrfeldgeometrien. |
| Generierungsdauer ohne Anzeige, ein Lauf | Median 0,038 ms, P95 0,207 ms, P99 0,641 ms. Kein Messwert für Eingabe oder FPS. |
| Zufällige vollständige Runden | 1.000 Niederlagen nach insgesamt 16.247 Zügen. Median 26.800, P95 61.160, Maximum 114.874 Punkte. Die Stichprobe belegt keine Balance im Meisterbereich. |
| Logiktests | Sechs Hilfen mit simulierten Anzeigeaufrufen, keine direkte Leerungsprämie, gesperrte Vorschau, Serienabbruch, gültige Altdaten und Rekorderhalt bestanden. |
| Wettbewerbe | 200 Wiederholungen und separat 200 Vergleiche alter/neuer Tages- und Wochenfolgen bestanden. Lokaler Worker mit SQLite im Speicher akzeptierte reguläre Läufe und verwarf fehlerhafte bzw. unvollständige Züge. Tageswert 15.600 nach 17, Wochenwert 24.160 nach 23 Zügen. Kein Produktivaufruf. |
| test-offline.cjs | Simulierte Cache-Antwort offline und Pfadabgrenzung bestanden. Kein echter Offline-Browsernachweis. |
| test-browser.cjs | **Start fehlgeschlagen.** Chromium-Binärdatei fehlte. Keine Aussage über Layout, Bedienung, echte Speicherung, Dialoge oder Laufzeit aller 23 Sprachen. 23 eindeutige Optionen statisch ermittelt. Wiederholen mit Playwright und installiertem Chromium, optional Pfad über CHROMIUM. |
| Geräte und kommerzielle Dienste | Nicht ausgeführt. Keine iOS-, Android-, Tablet-, Store-, Werbe-, Last- oder Live-Serverfreigabe. |

### Vorgezogene Tests für Phasen 4 und 5 · Isolierte Prüfmodule

Ausgang ist der Alpha-Kern d405fea. Die folgenden Dateien sind im Browser nicht geladen. Die laufende Spielmechanik, Bestände, Preise und Serverkonfiguration ändern sich durch sie nicht.

**levels.cjs und test-levels.cjs** nutzen den bestehenden Vorlagenansatz aus dem lokalen Entwurf. Sieben Bereiche mit einer bis sieben zu räumenden Linien, variablen Lücken und vorgeschriebenen Figuren. Das Hauptziel gibt einen Stern, ein bzw. zwei verbleibende Züge geben weitere Sterne. Die Testfolge erzeugt 500 Abenteuerlevel und die 12 × 50 Monatslevel für 2027. Sämtliche 1.100 konstruierten Lösungen wurden mit eventStep nachgespielt. Auch Freischaltung, Wiederholung, maximale 1.500 Sterne, 1.575 einmalige Abenteuer-Coins und vier Auszeichnungen je Monat bestanden. Noch fehlen Menüanbindung, Speicherung, Zielvielfalt, praktische Schwierigkeitsbewertung, Serverprüfung und Aktivierung. Neue Monate vor der Freischaltung erneut testen. Keine Messung der Ladezeit.

**test-economy.cjs** ist ein lokales Modell ohne Zahlungs- oder Freischaltfunktion. Je 100.000 Ziehungen in der Reihenfolge Coins / Helfer / Normal / Ungewöhnlich / Selten / Episch / Legendär ergaben folgende Häufigkeiten.

| Simulation | Absolute Häufigkeiten |
|---|---|
| Kostenlos | 76.876 / 20.024 / 3.100 / 0 / 0 / 0 / 0 |
| Video | 64.887 / 25.210 / 3.980 / 2.941 / 1.950 / 1.032 / 0 |
| Premium, nur Modell | 50.059 / 25.079 / 5.015 / 4.875 / 7.030 / 4.947 / 2.995 |

Keine leeren Ziehungen. Jede Kategorie lag weniger als 0,6 Prozentpunkte von der Vorgabe entfernt. Entschädigung bei voller Seltenheit separat geprüft. Die Simulation verwaltet je Seltenheit zehn Plätze und keine individuellen Design-IDs. Der Test ersetzt weder Transaktionskontrolle noch Zufallsprüfung eines realen Dienstes.

| Szenario mit je 200 Modellprofilen | Ø Guthaben Tag 30 | Tag 90 | Tag 365 | Ø Zufluss / Verbrauch bis Tag 365 ohne Startguthaben | Ø Designs am Ende |
|---|---:|---:|---:|---:|---:|
| Nur Gratisziehung | 306 | 440 | 661 | 50.774 / 51.113 | 10,9 |
| Dazu zwei Videoziehungen täglich | 10.590 | 24.065 | 8.033 | 184.115 / 177.082 | 46,6 |
| Dazu eine Premiumziehung täglich und 1.000 gekaufte Coins alle 30 Tage ab Tag 1 | 19.278 | 36.901 | 223.220 | 345.545 / 123.325 | 50,0 |

Annahmen je Profil sind tägliche Aktivität, 25 Aufgaben-Coins täglich, 105 wöchentlich, 10 pro Woche aus Turnieren, eine vollständige Empfehlung, sechs Punktemarken, ein Abenteuerlevel täglich, ein gleichverteilter Helferbedarf pro Tag und wöchentlich das günstigste noch erschwingliche neue Design. Bestand geht vor Kauf. Alle sechs Helfertypen sind im Modell gleich wahrscheinlich. Keine realen Nutzerdaten, keine Vorhersage, keine Auszahlungen. Die hohe Ansammlung nach voller Sammlung spricht für weitere Tests mit unterschiedlichen Aktivitäts- und Verbrauchsmustern. Preise bleiben unverändert. Monatsprämien, andere Paketmischungen, gezielte Sparstrategien, Abbrüche und Erstattungen separat variieren.

### Rückkehr und Aufwand

Für den gesamten Versuch genügt die Rückkehr zum unveränderten main oder ein neuer Branch vom Sicherungscommit. Für die Modulvariante den zweiten Sicherungscommit verwenden. Für die isolierten Prüfmodule genügt d405fea. Keine Historie überschreiben. Alpha-Spielstände separat exportieren, falls später ein Rücktransfer nötig wird. Die ältere Version liest die neuen Schlüssel nicht. Kein kostenpflichtiger Dienst gebucht. Künftige Kosten für Hosting, Backups, Stores, Anbieter und rechtliche Prüfung sind nicht beauftragt und nicht beziffert.

## 5. Priorisierter Umsetzungsplan

| Priorität und Phase | Nächste Änderung | Bedingung für Abschluss |
|---|---|---|
| P1 · 2 | Browserumgebung herstellen, Importversionen, Abbruch, Werbesperren, volle und gesperrte Felder, Vorschau nach Rücknahme und Spielstandkonflikte prüfen. Realistischere Spielstrategien simulieren. | Keine Datenverluste, unberechtigten Prämien oder verdeckten Austausche. Alte Turnierprüfungen bleiben kompatibel. |
| P1 · 3 | Eine Startseite und Spielversion, gemeinsames Logo, fünf Bereiche, Tutorial, Übersetzungsprüfung, Audio- und Bedienhilfen. | Jede Schaltfläche in relevanten Zuständen, RTL und lange Texte getestet. Erst dann Einstieg umstellen. |
| P1 · 4 | Levelmodul mit vorhandener Spielansicht verbinden, Vorlagen variieren, Fortschritt nach jeder Aktion sichern, Aufgaben und Erfolgsregeln zusammenführen. | Gesamte Kampagne und aktueller Monat über den echten Client lösbar, keine Doppelprämien. |
| P1 · 5 | Gemeinsamer Katalog und Besitzmodell, getrennte Hintergründe, Vorschau, Restpreise, Aufgaben und Guthabenmodell. | Alle Kauf-, Abbruch-, Dubletten- und Grenzfälle geprüft. Premium-Zufall bleibt gesperrt. |
| P0 vor Onlinebetrieb · 6 | Identität, Rollen, Löschung, Export, Transaktionsjournal, Gerätebudgets, Wiederholungsschutz, Konflikte, Serverzeit, Backups und getrennte Umgebungen. | Zweigeräte-, Rechte-, Ausfall- und Wiederherstellungstest bestanden. |
| P1 · 7 | Versionierte gemeinsame Regeln, begrenzte Turnierversuche, Rangteilung, Duo-Einladungen, Versionsabgleich und Übergabe nach drei Figuren. | Parallele Züge, ungültige Einladungen, Abbruch, Wiederverbindung und einmalige Ausschüttung geprüft. |
| P1 · 8 | Geschützte Verwaltung, Kennzahlen, Warnungen, Exporte und Konfigurationsversionen. | Berechtigungs- und Rückrollprüfung ohne Änderung bestätigter Buchungen. |
| P0 vor Monetarisierung · 9 | Auszahlung, Betreiberstatus, Verträge und Rechtsfreigaben nachweisen. Erst dann Anbieter im Testbetrieb anbinden. | Kauf, Storno, Erstattung, Videoabschluss und Wiederherstellung verifiziert. Andernfalls kostenlose Testfassung. |
| P1 · 10 | Vollständige Automatisierung, reale Geräte, Leistung und interne Alpha vor gestaffelter Beta. | Keine offenen P0/P1. Messprotokoll, Datenschutz- und Markenfreigaben vorhanden. |
| 11–12 | Erst nach ausdrücklicher Freigabe begrenzter Start, dann Auswertung und kontrollierte Vergleiche. | Reale Bindung, Stabilität und Wirtschaftlichkeit belegt. Keine automatischen Preisänderungen oder Marketingausgaben. |

**Empfehlung:** Nur interne Weiterentwicklung. Keine Zusammenführung in main, keine öffentliche Testverteilung, keine Monetarisierung.

## 6. Weiterentwicklung · 22.12.2026 · Abenteuer und Branding

- ShapeX-Wortzeichen aus bestehender eigener Formensprache: gespiegeltes P, kontrastreiches Energie-X. Startansicht, Spielkopf, Teilkarten und Dateiname angepasst. Slogan, finale Farbpalette, Store-Medien und Markenfreigabe weiterhin offen.
- Abenteuer-Auswahl mit sieben Bereichen und 500 sequenziell freischaltbaren Leveln, Ziel und Zuglimit im Spielfeld, Sterne, Wiederholung und Fortsetzen. Der Endlosspielstand bleibt separat. Abenteuer-Züge verwenden den vorhandenen Spielkern; kein Helfer, keine Werbung und keine Turniereinreichung in diesem Modus. Fortschritt, Versuch und Münzprämie stehen zusammen im Alpha-Spielstand. Beim Laden wird ein Versuch aus seiner Zugfolge rekonstruiert. Die lokale Prämienprüfung ist keine serverseitige Manipulationssicherung.
- Levelbau aus levels.cjs in die HTML-Datei eingebettet, damit der bestehende Offline-Cache keine neue Abhängigkeit benötigt. sync-levels.cjs aktualisiert den generierten Abschnitt, test-adventure.cjs prüft Quellgleichheit. Keine unabhängige zweite Level-Engine. Monatslevel sind weiterhin nur als Modul getestet, noch nicht im Menü aktiv.
- Effekte- und Bewegungseinstellungen werden nicht mehr pauschal beim Import aktiviert.
- Erneut bestanden: test-core.cjs (10.000 Gruppen, 1.000 Runden, Hilfen und Turniervergleiche), test-levels.cjs (1.100 Lösungspfade), test-offline.cjs (simulierter Cache), test-adventure.cjs (500 Level über den integrierten Adventure-Step, 1.500 Sterne, 1.575 zusätzliche Coins, keine Doppelprämie, Rekonstruktion und Normalisierung). JavaScript-Syntax geprüft.
- **Blocker:** Browserstart auch mit /usr/bin/chromium fehlgeschlagen, weil die ausführbare Chromium-Datei fehlt. Keine reale Bedien-, Layout-, Offline-, iOS- oder Android-Abnahme. Die neuen Abenteuertexte sind zunächst deutsch. Das veröffentlichte Alpha-Abbild bleibt bis zur Freigabe unverändert. Keine Änderung an Produktionsdaten, keine kostenpflichtigen Dienste.
- Nächste Schritte: Browserabnahme, endgültiges Menü und Übersetzungen, Monatsmodus, Shop/Ökonomieregeln; anschließend Server und Together.

## 7. Weiterentwicklung · 22.12.2026 · Hauptmenü und Monats-Event

- Fünf Hauptbereiche im gemeinsamen Startmenü: Spielen, Wettbewerbe, Aufgaben, Designs, Shop. Die genaue Benennung ist eine vorläufige Designentscheidung. Vorhandene Wettbewerbs-, Missions-, Design-, Shop-, Geschenk- und Ranglistenfunktionen sind verlinkt; keine zweite Implementierung. Shape Together ist als Online-Modus sichtbar, aber bis zur Serverintegration deaktiviert.
- 50 Monatslevel mit derselben Engine, derselben Ansicht und demselben Speichermechanismus wie das Abenteuer. Fortschritt, Zugfolge, Sterne und Abzeichen sind pro Monat getrennt; ältere Monate bleiben erhalten. Wechsel am Monatsersten um 03:00 Uhr Europe/Belgrade, inklusive Sommerzeit. Ein abgelaufener Versuch erhält keine neue Prämie. Für Onlinebetrieb ist zwingend Serverzeit erforderlich.
- Abzeichen nach Level 10, 25, 40 und 50; 100 lokale Testmünzen nach erstmaligem Abschluss von Level 50. Keine Onlineauszahlung oder Echtgeldfunktion. Endlos- und Abenteuerfortschritt bleiben getrennt. Wiederholungen können Sterne verbessern, ohne den Abschlussbonus zu vervielfachen.
- test-monthly.cjs: 600 Level in zwölf Monaten 2027 über den integrierten Adventure-Step nachgespielt, 48 Abzeichen, 1.200 zusätzliche Testmünzen, kein Doppelbonus, Speicherung und Rekonstruktion, gesperrte Level, Monatswechsel im Winter und Sommer, alte Monatsdaten und Abenteuerhistorie erhalten. JavaScript-Syntax, fünf Menüaktionen, eindeutige statische IDs und SVG-Verweise geprüft. Bestehende Kern-, Level-, Abenteuer- und Cache-Tests ebenfalls bestanden.
- Neue statische Menütexte für Deutsch, Englisch und Albanisch ergänzt; dynamische Texte und die vollständige Prüfung aller 23 Sprachen weiterhin offen. Keine Browser-/Mobilabnahme möglich (Chromium-Binary fehlt). Zielvielfalt, tatsächliche Schwierigkeitskurve, persistenter Server, geräteübergreifender Schutz und weitere Shopregeln offen.
- Keine Änderung an main, dem veröffentlichten Alpha-Abbild oder historischen Demos. Nächster Umsetzungsschritt: gemeinsamer Katalog, Besitzmodell, Shop-Restpreis und Ökonomieregeln in der bestehenden Version; danach Serverintegration, Online-Wettbewerbe und Shape Together.

## 8. Weiterentwicklung · 22.12.2026 · Shop und Designbesitz

- Gemeinsamer Katalog: 25 Figuren- und 25 Hintergrunddesigns auf Basis vorhandener eigener Grafiken, je fünf Normal (500), Ungewöhnlich (1.500), Selten (3.000), Episch (7.500), Legendär (15.000 Coins). Auswahl unabhängig gespeichert; 625 Kombinationen der regulären Designs, zusätzlich Klassisch und frühere Designs. Konkrete Zuordnung der vorhandenen Motive zu Seltenheiten und Royal Gold ist vorläufig; neue Stufeneffekte und visuelle Geräteprüfung noch offen.
- Besitz getrennt nach Figuren/Hintergrund, Aktivierung ohne weitere Zahlung, beliebige Kombination, Vorschau mit aktuellem Gegenstück, Seltenheitsfilter, Preis-/Namenssortierung und gespeicherte Favoriten. Lokale Speicherung vor Aktualisierung des Kontos; Kaufabbruch verändert nichts. Kein regulärer Verkauf von Rekorddesigns. Bestehende Rekordschwellen noch nicht auf sämtliche sieben endgültigen Erfolgsregeln umgestellt.
- Migration: Guthaben, aktives altes Design als Figuren- und Hintergrundrecht, explizite alte Besitzrechte, Sammler-Extras und Champion/Pro erhalten. Unbekannte alte Besitz-IDs zusätzlich als Migrationsdaten behalten. Die früher pauschal frei ausprobierbaren, nicht als Besitz oder aktiv gespeicherten Entwürfe sind keine nachgewiesenen Erwerbsrechte; ihre Grafikdefinitionen bleiben vorhanden. Keine Änderung historischer Dateien. Starter bei neuem lokalem Spielstand: 1.000 Münzen, je eine Bombe, Blitz und Figurentausch, normales Blockdesign Holz (vorläufige Auswahl).
- Royal-Gold-Kollektion: 25.000 statt 30.000 Coins. Bei Besitz eines Bestandteils wird dessen Einzelpreis von 15.000 abgezogen, verbleibend 10.000 Coins; bei Besitz beider 0. Diese konkrete Restpreisformel ist die Umsetzungsauslegung und noch gesondert zu bestätigen. Fehlbeträge und kleinste ausreichende Paketoption werden angezeigt, ebenso die Möglichkeit des kostenlosen Erspielens. Keine automatische Bestellung oder Guthabengutschrift.
- Sieben Shopbereiche: Münzen, Fähigkeiten, Figurendesigns, Hintergründe, Premium, Spezialangebote und Belohnungen. Bestätigte Münzpakete 1.000/0,99 €, 3.500/2,99 €, 6.500/4,99 €, 14.000/9,99 €, 30.000/19,99 €, 80.000/49,99 €. Preise als Vorschau, alle Echtgeldkäufe und Premiumfunktionen gesperrt. Bestehende Helferpreise und Geschenklogik noch unverändert, keine neue Werbung. Alte Sammlerangebote mit bisherigen Preisen getrennt erhalten.
- test-shop.cjs bestanden: 50 Katalogartikel, 625 Kombinationen als Speicher-/Normalisierungstest, sechs Pakete, Fehlbetrag 5.000 und Paket 6.500, Royal-Gold-Teilbesitz, vollständiger Erwerb, Wiederholung, Guthaben, Favoriten und Altbestände. test-core.cjs, test-monthly.cjs, test-adventure.cjs, test-levels.cjs und test-offline.cjs ebenfalls bestanden. Keine echte Browser- oder Smartphone-Abnahme, keine serverseitige Transaktionsprüfung. Neue UI-Texte zunächst deutsch.
- Keine Veröffentlichung, main und bisherige Alpha bleiben unverändert. Nächste Schritte: bestätigtes Geschenk-/Aufgabenmodell, Helferpreise, erweiterte Langzeitsimulation, dann serverseitiges Guthaben-/Transaktionsjournal und Online-Prüfungen.
