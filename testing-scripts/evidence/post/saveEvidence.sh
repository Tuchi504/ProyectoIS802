#!/bin/bash

curl -s -X POST "https://sistema-reportes.ddns.net/api/report-evidences/post/" \
     -F "evidenceArchive=@img.jpg" \
     -F "reportUUID=0be6b515-cbd7-40f8-9421-597516a61315" | jq
