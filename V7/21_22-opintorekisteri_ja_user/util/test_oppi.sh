#!/usr/bin/env bash

RAW="/tmp/arviointi_raw.txt"
OUT="/home/juuso/rajapinnat/arviointi_ajot.txt"

set -a
source /home/juuso/rajapinnat/.env
set +a


{
	echo "# Lisätään 2 opiskelijaa"
	echo "POST (opiskelija)"
	curl -sS -i -X POST http://localhost:3000/opiskelija \
	 -H "Content-Type: application/json" \
	 -d '{"etunimi":"Jorma","sukunimi":"Jortikka","osoite":"Kotikatu 1","luokkatunnus":"TVT1234"}'
	echo ""

	echo "POST (opiskelija toinen)"
	curl -sS -i -X POST http://localhost:3000/opiskelija \
	 -H "Content-Type: application/json" \
	 -d '{"etunimi":"Marjatta","sukunimi":"Marjattainen","osoite":"Tie 1","luokkatunnus":"TVT4321"}'
	echo ""

	echo "# Haetaan kaikki opiskelijat"
	echo "GET (opiskelija)"
	curl -sS -i http://localhost:3000/opiskelija | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Muokataan opiskelijaa id 1"
	echo "PUT (opiskelija 1)"
	curl -sS -i -X PUT http://localhost:3000/opiskelija/1 \
	 -H "Content-Type: application/json" \
	 -d '{"etunimi":"Hatti","sukunimi":"Watti","osoite":"Osoite 1","luokkatunnus":"TVT5555"}'
	echo ""

	echo "# Haetaan opiskelijat muokkauksen jälkeen"
	echo "GET (opiskelija muokattu)"
	curl -sS -i http://localhost:3000/opiskelija | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Lisätään 2 opintojaksoa"
	echo "POST (opintojakso)"
	curl -sS -i -X POST http://localhost:3000/opintojakso \
	 -H "Content-Type: application/json" \
	 -d '{"koodi":"TIC101","laajuus":5,"nimi":"Tietokannat"}'
	echo ""

	echo "POST (opintojakso toinen)"
	curl -sS -i -X POST http://localhost:3000/opintojakso \
	 -H "Content-Type: application/json" \
	 -d '{"koodi":"TIC102","laajuus":5,"nimi":"Web-ohjelmointi"}'
	echo ""

	echo "# Haetaan kaikki opintojaksot"
	echo "GET (opintojakso)"
	curl -sS -i http://localhost:3000/opintojakso | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Muokataan opintojaksoa id 1"
	echo "PUT (opintojakso 1)"
	curl -sS -i -X PUT http://localhost:3000/opintojakso/1 \
	 -H "Content-Type: application/json" \
	 -d '{"koodi":"555232","laajuus":6,"nimi":"Krapula"}'
	echo ""

	echo "# Haetaan opintojaksot muokkauksen jälkeen"
	echo "GET (opintojakso muokattu)"
	curl -sS -i http://localhost:3000/opintojakso | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Lisätään 2 arviointia (idOpiskelija ja idOpintojakso oltava olemassa)"
	echo "POST (arviointi)"
	curl -sS -i -X POST http://localhost:3000/arviointi \
	 -H "Content-Type: application/json" \
	 -d '{"paivamaara":"2026-12-09","arvosana":4,"idOpiskelija":1,"idOpintojakso":1}'
	echo ""

	echo "POST (arviointi toinen)"
	curl -sS -i -X POST http://localhost:3000/arviointi \
	 -H "Content-Type: application/json" \
	 -d '{"paivamaara":"2026-12-09","arvosana":5,"idOpiskelija":2,"idOpintojakso":2}'
	echo ""

	echo "# Haetaan kaikki arvioinnit"
	echo "GET (arviointi)"
	curl -sS -i http://localhost:3000/arviointi | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Muokataan arviointia id 1"
	echo "PUT (arviointi 1)"
	curl -sS -i -X PUT http://localhost:3000/arviointi/1 \
	 -H "Content-Type: application/json" \
	 -d '{"paivamaara":"2026-12-09","arvosana":5,"idOpiskelija":1,"idOpintojakso":1}'
	echo ""

	echo "# Haetaan arvioinnit muokkauksen jälkeen"
	echo "GET (arviointi muokattu)"
	curl -sS -i http://localhost:3000/arviointi | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Poistetaan arviointi id 1"
	echo "DELETE (arviointi 1)"
	curl -sS -i -X DELETE http://localhost:3000/arviointi/1
	echo ""

	echo "# Haetaan arvioinnit poiston jälkeen"
	echo "GET (arviointi poistettu)"
	curl -sS -i http://localhost:3000/arviointi | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Poistetaan opiskelija id 7 ja opintojakso id 9"
	echo "DELETE (opiskelija 7)"
	curl -sS -i -X DELETE http://localhost:3000/opiskelija/7
	echo ""

	echo "DELETE (opintojakso 9)"
	curl -sS -i -X DELETE http://localhost:3000/opintojakso/9
	echo ""
	
	echo "Kokeillaan poistaa opintojakso ja opiskelija, joilla on arviointeja"
	echo "DELETE (opiskelija 2)"
	curl -sS -i -X DELETE http://localhost:3000/opiskelija/2
	echo ""

	echo "DELETE (opintojakso 2)"
	curl -sS -i -X DELETE http://localhost:3000/opintojakso/2
	echo ""
	
	echo "# Tarkistetaan lopputilanne (opiskelija ja opintojakso)"
	echo "GET (opiskelija loppu)"
	curl -sS -i http://localhost:3000/opiskelija | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "GET (opintojakso loppu)"
	curl -sS -i http://localhost:3000/opintojakso | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

} > "$RAW"

# siistii hieman tulosteesta turhaa pois
grep -E '^(# |POST|GET|PUT|DELETE|HTTP/|\[|\{|Error|SqlError)' "$RAW" > "$OUT"
