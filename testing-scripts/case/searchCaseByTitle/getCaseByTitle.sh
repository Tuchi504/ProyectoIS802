#!/bin/bash

curl  -X GET "https://sistema-reportes.ddns.net/api/cases-search/get/index.php?title=caso"  | jq
