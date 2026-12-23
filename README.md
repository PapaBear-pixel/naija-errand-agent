# Naija Errand Desk

Live site: https://papabear-pixel.github.io/naija-errand-agent/

Truthful prototype for Cognizant's Open Agentic Web Challenge. A Lagos errand website for humans and browser agents: transparent demo pricing, quote by distance/urgency, demo slots, form filling, and browser-local demo requests with confirmation. No real rider dispatch, no payment, no wallet, no KYC.

## Agent files
- `agent-manifest.json` - discovery manifest
- `naija_errand_desk.network.json` - network/tool specification
- `site-actions.js` - shared tools used by the human form and browser assistant: `list_services`, `quote_errand`, `check_slots`, `fill_request_form`, `create_demo_request`, `look_up_request`, `cancel_demo_request`
- `index.html` - live page and browser assistant interface

## How to run locally

This is a static site with no build step:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or open `index.html` directly in a browser.

## Prototype limits

Demo only: pricing and slots are illustrative, requests are stored browser-locally, and there is no real rider dispatch, payment, wallet, or KYC.
