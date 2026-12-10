#!/usr/bin/env bash

RAW="/tmp/rajapinnat_raw.txt"
OUT="/home/juuso/rajapinnat/kirja_ajot.txt"

set -a
source /home/juuso/rajapinnat/.env
set +a

# tyhjää tietokanta ensin, niin ei tuu pirusti duplicateja
RAW="/tmp/rajapinnat_raw.txt"
OUT="/home/juuso/rajapinnat/ajot.txt"

MYSQL_PWD="$DB_PASSWORD" mariadb -h "${DB_HOST:-127.0.0.1}" -u "$DB_USER" "$DB_NAME" \
  -e "TRUNCATE TABLE book; TRUNCATE TABLE borrower;"

{
	echo "# Lisätään 2 kirjaa"
        echo "POST (book)"
        curl -sS -i -X POST http://localhost:3000/book \
         -H "Content-Type: application/json" \
         -d '{"name":"Tuntematon potilas","author":"Arttu Wiskari","isbn":"99-12341234"}'
	echo ""        
        echo "POST (book toinen)"
	curl -sS -i -X POST http://localhost:3000/book \
         -H "Content-Type: application/json" \
         -d '{"name":"Tuntematon sotilas","author":"Väinö Linna","isbn":"99-43214321"}'

	echo ""

	echo "# Hakee kaikki kirjat"
        echo "GET (book)"
	curl -sS -i http://localhost:3000/book | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""

	echo "# Muokataan kirjaa, jonka id on 1"
        echo "PUT (Book)"
        curl -sS -i -X PUT http://localhost:3000/book/1 \
         -H "Content-Type: application/json" \
         -d '{"name":"Tunnettu sotilas","author":"Wäinö Linna","isbn":"99-444444444"}'
        echo ""
	
	echo "# Haetaan kirjat uudestaan kun on muokattu ja todetaan että kirja on tosiaan muuttunut" 
        echo "GET (book muokattu)"
	curl -sS -i http://localhost:3000/book | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'        
	echo ""
	
	echo "# Poistetaan kirja indeksistä 1"
        echo "DELETE (book 1)"
        curl -sS -i -X DELETE http://localhost:3000/book/1
        echo ""

	echo "# Haetaan kirjat uudestaan kun on poistettu ja todetaan että kirja on tosiaan hävinnyt" 
        echo "GET (book poistettu)"
	curl -sS -i http://localhost:3000/book | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'        
	echo ""	
	
	echo "# Lisätään lainaaja"
        echo "POST (borrower)"
        curl -sS -i -X POST http://localhost:3000/borrower \
         -H "Content-Type: application/json" \
         -d '{"fname":"Matti","lname":"Meikäläinen","streetaddress":"Esimerkkikatu 1"}'
        echo ""
	
	echo "# Haetaan kaikki lainaajat"
        echo "GET (borrower)"
        curl -sS -i http://localhost:3000/borrower | awk 'BEGIN{body=0} /^\r?$/{body=1; next} body{print}' | jq -c '.[]'
	echo ""
	
} > "$RAW"

# siistii hieman tulosteesta turhaa pois
grep -E '^(# |POST|GET|PUT|DELETE|HTTP/|\[|\{|Error|SqlError)' "$RAW" > "$OUT"
