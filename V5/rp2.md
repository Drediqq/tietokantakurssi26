# Rajapinnat osa 2
## 15 Callback
[Callback](irtojs/15-callback.js)
## 16 Assosiatiivinen taulukko
[Assosiatiivinen taulukko](irtojs/16-ass_taulukko.js)
## 17 Olio
[Olio](irtojs/17-olio.js)
## 18 Javascript tehtäviä
[Tehtävä A](irtojs/18-a-javascript_teht.js)<br>
[Tehtävä B](irtojs/18-b-javascript_teht.js)

## 19 Routing ja middleware
Kyseinen node (ja tietokanta) pyörii paikallisella "palvelimella". 

[users.js](19-routing_ja_middleware/routes/users.js)

Tämä alla oleva teksti on tuotettu hyvin yksinkertaisella bash scriptillä: [test.sh](testiajot/test.sh) joka kirjoittaa tämän [tämän](testiajot/ajot.txt) kaltaisen tiedoston.

Onnistuin myös lukemaan nämä samat tiedot "atac" nimisellä sovelluksella. (https://github.com/Julien-cpsn/ATAC).

```text
GET example
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 28
ETag: W/"1c-U11lOZ+O/bDnrcT3F2Lr+BxaR8U"
Date: Mon, 23 Nov 2026 14:40:24 GMT
Connection: keep-alive
Keep-Alive: timeout=5

tämä on GET /users/example

GET 1 para
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 11
ETag: W/"b-4R9Zw8MStT4n4Dj6+ZvLpW6zBa0"
Date: Mon, 23 Nov 2026 14:40:24 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Iltaa Jorma

GET 2 para
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 21
ETag: W/"15-b0bqQJNsLKr5YXoa+er3qfwHNtI"
Date: Mon, 23 Nov 2026 14:40:24 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Huomenta Jorma Ollila

POST
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 16
ETag: W/"10-hITBdy+x0w+dJ+6cyeZtlRBZGJI"
Date: Mon, 23 Nov 2026 14:40:24 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"nimi":"Jorma"}

sysctl lokit
Nov 23 14:40:13 mariadb-lxc systemd[1]: rajapinnat.service: Deactivated successfully.
Nov 23 14:40:13 mariadb-lxc systemd[1]: Stopped rajapinnat.service - Rajapinnat Express Service.
Nov 23 14:40:13 mariadb-lxc systemd[1]: Started rajapinnat.service - Rajapinnat Express Service.
Nov 23 14:40:17 mariadb-lxc node[10064]: Middleware.. route:  /users/example
Nov 23 14:40:17 mariadb-lxc node[10064]: GET /users/example 200 9.030 ms - 28
Nov 23 14:40:18 mariadb-lxc node[10064]: Middleware.. route:  /users/example
Nov 23 14:40:18 mariadb-lxc node[10064]: GET /users/example 304 1.942 ms - -
Nov 23 14:40:24 mariadb-lxc node[10064]: Middleware.. route:  /users/example
Nov 23 14:40:24 mariadb-lxc node[10064]: GET /users/example 200 0.991 ms - 28
Nov 23 14:40:24 mariadb-lxc node[10064]: Middleware.. route:  /users/example/Jorma
Nov 23 14:40:24 mariadb-lxc node[10064]: GET /users/example/Jorma 200 1.654 ms - 11
Nov 23 14:40:24 mariadb-lxc node[10064]: Middleware.. route:  /users/example2/Jorma/Ollila
Nov 23 14:40:24 mariadb-lxc node[10064]: GET /users/example2/Jorma/Ollila 200 1.080 ms - 21
Nov 23 14:40:24 mariadb-lxc node[10064]: Middleware.. route:  /users
Nov 23 14:40:24 mariadb-lxc node[10064]: POST /users 200 10.140 ms - 16
```

