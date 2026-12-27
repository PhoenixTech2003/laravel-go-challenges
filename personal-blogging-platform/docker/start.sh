#!/bin/sh
node bootstrap/ssr/app.js &

# Wait up to 5 seconds so the first visitor after a cold start gets SSR.
# Without it, Laravel falls back to client-side rendering.
for _ in $(seq 50); do
    nc -z 127.0.0.1 13714 && break
    sleep 0.1
done

exec ./server
