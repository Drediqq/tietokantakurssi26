{
  echo "GET example"
  curl -i -s http://localhost:3000/users/example
  echo -e "\n"

  echo "GET 1 para"
  curl -i -s http://localhost:3000/users/example/Jorma
  echo -e "\n"

  echo "GET 2 para"
  curl -i -s http://localhost:3000/users/example2/Jorma/Ollila
  echo -e "\n"

  echo "POST"
  curl -i -s -X POST http://localhost:3000/users \
    -H "Content-Type: application/json" \
    -d '{"nimi":"Jorma"}'
  echo -e "\n"

  echo "sysctl lokit"
  sudo journalctl -u rajapinnat.service -n 15 --no-pager
} 2>&1 | tee ajot.txt
