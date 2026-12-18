# Spielezimmer

Private Spieleseite für zwei Teams mit je zwei Leuten: Ein Glücksrad dreht bei allen gleichzeitig. Ein ★-Spiel spielt ihr direkt hier auf der Seite, bei anderen Spielen tragt ihr nur das Siegerteam ein. Alle Ergebnisse landen in einer gemeinsamen Tabelle.

- Seite: `index.html`
- Verbindung zu Firebase (Anmeldung und Datenbank): `firebase.js`
- Deine Firebase-Werte: `firebase-config.js`
- Muster für die Zugriffsregeln: `firestore.rules`. Die echten Regeln mit euren Adressen stehen nur in der Firebase-Konsole.

## Einrichtung

### 1. Firebase-Projekt anlegen
1. Öffne https://console.firebase.google.com und melde dich mit deinem Google-Konto an.
2. Klicke auf **Projekt erstellen** und gib einen Namen ein, z. B. `spielezimmer`. Google Analytics brauchst du nicht.

### 2. Web-App registrieren
1. Klicke in der Projektübersicht auf das Web-Symbol `</>`.
2. Gib einen App-Namen ein. Firebase Hosting brauchst du nicht.
3. Kopiere die angezeigten Werte (`apiKey`, `authDomain`, `projectId` …) in `firebase-config.js`.

### 3. Google-Anmeldung einschalten
1. Öffne **Authentication** und klicke auf **Los gehts**.
2. Wähle unter **Anmeldemethode** den Anbieter **Google** aus, aktiviere ihn und speichere.
3. Öffne unter **Einstellungen > Autorisierte Domains** den Punkt **Domain hinzufügen** und trag `DEINNAME.github.io` ein.

### 4. Datenbank anlegen und schützen
1. Öffne **Firestore Database** und klicke auf **Datenbank erstellen**. Wähle einen Standort in Europa, z. B. `europe-west3` (Frankfurt), und starte im **Produktionsmodus**.
2. Öffne den Reiter **Regeln** und ersetze den Inhalt durch den Inhalt von `firestore.rules`.
3. Trag dort eure vier Google-Adressen ein (kleingeschrieben) und klicke auf **Veröffentlichen**.

### 5. Online stellen mit GitHub Pages
1. Öffne im Repository auf GitHub **Settings > Pages**.
2. Wähle unter **Build and deployment** bei **Source** die Option **Deploy from a branch**, dann den Branch `main` und den Ordner `/ (root)`, und speichere.
3. Nach ein bis zwei Minuten ist die Seite unter `https://DEINNAME.github.io/spielezimmer/` erreichbar.

Hinweis: Mit einem kostenlosen GitHub-Konto funktioniert Pages nur bei öffentlichen Repositories. Das ist unbedenklich, weil hier keine Geheimnisse und keine E-Mail-Adressen liegen. Der Zugriff ist allein über die Firestore-Regeln geschützt.
