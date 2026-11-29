#!/usr/bin/env bash
# Run this from the folder containing the .webp files, on your own computer.
# Signatures were issued by your connected Cloudinary account and expire about 1 hour after issue.
CLOUD=oovmd9zi; KEY=552279992924545; TS=1795924228
PRESET=default_media_library_upload_preset_96a46aa05de8
AUDIT='eyJhY3Rvcl90eXBlIjoidXNlciIsImFjdG9yX2lkIjoiZTc4MTQ0NmY5ODMxY2MxOGM0YjIyODk4Njg4MDNhZDAiLCJ1c2VyX2V4dGVybmFsX2lkIjoiYmMxMzUwODBlNjMyYWJkMzA3NmNiNTU4NmIxMDY1IiwidXNlcl9jdXN0b21faWQiOiJzYXR5YW04ODUxNTExNTczMzc1MTE1MTU4OEBnbWFpbC5jb20iLCJjb21wb25lbnQiOiJjb25zb2xlIn0='
up() { # file name, signature
  echo "Uploading $1 ..."
  curl -s https://api.cloudinary.com/v1_1/$CLOUD/image/upload \
    -F "file=@$1.webp" -F "api_key=$KEY" -F "signature=$2" -F "timestamp=$TS" \
    -F "colors=0" -F "overwrite=true" -F "public_id=kalka-gear/$1" \
    -F "upload_preset=$PRESET" -F "audit_context=$AUDIT" | grep -o '"secure_url":"[^"]*"\|"message":"[^"]*"'
}
up canon-eos-r6            0117dc4cedcd877f494535892c016ed05c2c50d0
up canon-eos-r6-mark-ii    69cb79d5c6c534c23c6ef992b4b5f7aff36357a2
up canon-eos-80d           fab2a1f1c81b632c8ce9151fb82ab06f0386a94a
up canon-eos-r5            7b04f713b1d1d084dc72ebe94ad5e9d53012d16e
up canon-eos-5d-mark-iv    5f454375e3786121a42a6422c6c8d028b01c0e34
up sony-a7-iii             7b7ec37b81d4f8fe4bdd2b4a2f46b124cdba12f0
up sony-a7-iv              343cdb0cc9c6ff36ed32a9f26cad65c08ddbbf95
up sony-a7s-iii            e797d1a9af9c8056d0a0f72b2373fddcc3aa014c
up sony-a7r-v              7ddd82a4b03ccfcfd1dc7dfc00a610df127a4c33
up sony-a7-m5              1ae92bc16a87d721e2592fbbb1981cfa9385a4c9
