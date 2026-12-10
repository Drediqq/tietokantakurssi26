#!/usr/bin/env bash

RAW="/tmp/user_raw.txt"
OUT="/home/juuso/rajapinnat/user_ajot.txt"

set -a
source /home/juuso/rajapinnat/.env
set +a

# tyhjätään taulu
mariadb -h "${DB_HOST:-localhost}" -u "${DB_USER:-root}" -p"${DB_PASSWORD}" "${DB_NAME:-rajapinnat}" -e "DELETE FROM \`user\`;"
{
	echo "# Lisätään 2 käyttäjää"
	echo "POST (user)"
	curl -sS -i -X POST http://localhost:3000/user \
	 -H "Content-Type: application/json" \
	 -d '{"username":"masanykis","fname":"Matti","password":"Hunter2"}'
	echo ""

	echo "POST (user toinen)"
	curl -sS -i -X POST http://localhost:3000/user \
	 -H "Content-Type: application/json" \
	 -d '{"username":"joreoll","fname":"Jorma","password":"ollila123"}'
	echo ""

	echo "# Haetaan kaikki käyttäjät"
	echo "GET (user)"x
	curl -sS -i http://localhost:3000/user | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Muokataan käyttäjää masanykis laitetaan uusi nimi ja salasana"
	echo "PUT (user masanykis)"
	curl -sS -i -X PUT http://localhost:3000/user/masanykis \
	 -H "Content-Type: application/json" \
	 -d '{"username":"masanykis","fname":"Pekka","password":"2retnuH"}'
	echo ""

	echo "# Haetaan käyttäjät salasanan päivityksen jälkeen"
	echo "GET (user salasana päivitetty)"
	curl -sS -i http://localhost:3000/user | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Poistetaan Nykänen"
	echo "DELETE user masanykis"
	curl -sS -i -X DELETE http://localhost:3000/user/masanykis
	echo ""


	echo "# Tarkistetaan lopputilanne (user)"
	echo "GET (user loppu)"
	curl -sS -i http://localhost:3000/user | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

} > "$RAW"

# siistii hieman tulosteesta turhaa pois
grep -E '^(# |POST|GET|PUT|DELETE|HTTP/|\[|\{|Error|SqlError)' "$RAW" > "$OUT"
