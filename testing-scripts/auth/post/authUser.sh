#!/bin/bash

curl -X POST "https://sistema-reportes.ddns.net/api/login/post/" \
     -H "Content-Type: application/json" \
     -d '{
           "email": "agblandin@unah.hn",
           "password": "1234"
         }' | jq 
