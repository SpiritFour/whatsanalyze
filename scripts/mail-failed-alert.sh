#!/usr/bin/env bash
# Creates the Cloud Monitoring alert that emails when sendQueuedMail logs an
# error (a mail that could not be sent). Google sends the alert, so it still
# arrives when our own SMTP account is the thing that broke.
# Run once per project; rerunning creates a second policy.
#   scripts/mail-failed-alert.sh [project] [notification channel id]
set -euo pipefail
project=${1:-whatsanalyze-80665}
# The "AI caps" email channel, shared with the AI cap alerts.
channel=${2:-2906460079113376059}

policy=$(mktemp)
trap 'rm -f "$policy"' EXIT
cat >"$policy" <<'JSON'
{
  "displayName": "✉️ App mail failed",
  "combiner": "OR",
  "conditions": [
    {
      "displayName": "sendQueuedMail logged an error",
      "conditionMatchedLog": {
        "filter": "resource.type=\"cloud_run_revision\" AND resource.labels.service_name=\"sendqueuedmail\" AND severity>=ERROR"
      }
    }
  ],
  "alertStrategy": {
    "notificationRateLimit": { "period": "3600s" },
    "autoClose": "86400s"
  },
  "documentation": {
    "mimeType": "text/markdown",
    "content": "**App mail is not going out.** Read `delivery.error` on the failed `mail` docs (`delivery.state == \"ERROR\"`) or the sendqueuedmail logs, fix the cause (often the SMTP account), then resend: create a new `mail` doc with the old one's fields minus `delivery`, since the trigger only fires on create."
  }
}
JSON

gcloud alpha monitoring policies create --project "$project" \
  --policy-from-file "$policy" \
  --notification-channels "projects/$project/notificationChannels/$channel"
