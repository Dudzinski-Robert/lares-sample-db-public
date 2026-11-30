# lares-sample-db-public

Publiczna kopia `lares-sample-db` (bez `Dockerfile`), do scenariuszy 8-9 przed T-053 (quickstart 001, wymagania wstępne).

- SQLite w `/data/app.db` (`node:sqlite`, bez zależności),
- `node migrate.js` dopisuje wiersz do tabeli `migrations`,
- `GET /migrations` zwraca liczbę wierszy,
- słucha na `0.0.0.0:3000`.
