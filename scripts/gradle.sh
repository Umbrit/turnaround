#!/usr/bin/env bash
# Runs a Gradle build of the Android project (android/), and tries again, up to 3 times in all, when the only trouble
# was a refused or broken download. Maven Central and Google's Maven sometimes turn CI machines away (status 429).
# A real build error fails straight away.
# usage: scripts/gradle.sh <gradle tasks and options...>      e.g. scripts/gradle.sh assembleDebug
set -uo pipefail
cd "$(dirname "$0")/../android"
log="$(mktemp)"
status=1
for attempt in 1 2 3; do
  ./gradlew "$@" 2>&1 | tee "$log"
  status=${PIPESTATUS[0]}
  [ "$status" -eq 0 ] && exit 0
  if ! grep -qE 'status code (408|429|5[0-9]{2})|Could not (GET|HEAD|download)|Connection reset|connect timed out|Read timed out|Remote host terminated|Premature end of Content-Length' "$log"; then
    exit "$status"
  fi
  [ "$attempt" -lt 3 ] || break
  wait=$((attempt * 45))
  echo "::warning::A download failed during the Gradle build (attempt $attempt of 3). Trying again in $wait seconds."
  sleep "$wait"
done
exit "$status"
