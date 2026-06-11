Perform DNS lookup and traceroute: 

* nslookup dummyjson.com:-
Server:  reliance.reliance
Address: 2405:201:4052:6017::c0a8:1d01
Non-authoritative answer:
Name:    dummyjson.com
Addresses:
2606:4700:3031::ac43:cd2a
2606:4700:3033::6815:3d17
104.21.61.23
172.67.205.42

* traceroute dummyjson.com
Traceroute hops: 15


* Pagination Analysis:-
Endpoint: GET /https://dummyjson.com/products?limit=5&skip=10
Total available: 194
skip: 10,
limit: 5

* Header Analysis:-
Normal Request Headers ---

GET /products?limit=5&skip=10 HTTP/1.1
Host: dummyjson.com
User-Agent: curl/8.18.0
Accept: */*

Without User-Agent ---
***** normal_output.txt
Host: dummyjson.com
User-Agent: curl/8.18.0
Accept: */*
***** no_useragent.txt
Host: dummyjson.com
Accept: */*


With Fake Authorization ---
***** normal_output.txt
Accept: */*
***** fake_auth.txt
Accept: */*
Authorization: Bearer FakeToken123


* ETag Caching Analysis

First request: curl -I "https://dummyjson.com/products/1"
ETag received: "W/"5e6-bX+IgjHKZz+TflDmEXfyyaBO9Hk"
Status: 200 OK

Second Request (with If-None-Match):-curl -v -H "If-None-Match: W/\"5e6-bX+IgjHKZz+TflDmEXfyyaBO9Hk\"" "https://dummyjson.com/products/1"
Status: 304 Not Modified

* Node Server Observation-
  - http://localhost:3000/echo → [Screenshot](screenshots/echo.png)
  - http://localhost:3000/slow?ms=3000 → [Screenshot](screenshots/slow-ms=3000.png)
  - http://localhost:3000/cache → [Screenshot](screenshots/cache.png)
