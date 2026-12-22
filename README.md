# Naija Errand Desk

Live site: https://papabear-pixel.github.io/naija-errand-agent/

Truthful prototype for Cognizant's Open Agentic Web Challenge. A Lagos errand website for humans and browser agents: transparent demo pricing, quote by distance/urgency, demo slots, form filling, and browser-local demo requests with confirmation. No real rider dispatch, no payment, no wallet, no KYC.

## Agent files
- `agent-manifest.json` - discovery manifest
- `naija_errand_desk.network.json` - network/tool specification
- `site-actions.js` - shared tools used by the human form and browser assistant: `list_services`, `quote_errand`, `check_slots`, `fill_request_form`, `create_demo_request`, `look_up_request`, `cancel_demo_request`
- `index.html` - live page and browser assistant interface

## Demo video script for Peter (own voice, under 2 minutes)
Record screen + your real voice. Do not use AI voice.

0:00-0:15 "Hello, I am Peter. This is Naija Errand Desk, my live agentic website for Lagos errands. It is a truthful prototype: no real rider and no payment."
Show homepage and pricing.

0:15-0:40 "A person can use the form, and an agent can use the same tools. The site publishes an agent manifest and a network specification."
Click manifest/network links briefly, return.

0:40-1:05 Click prompt: "Quote a document delivery for 8 km, urgent." Say: "The assistant calls the quote tool and shows the formula and total."

1:05-1:30 Click prompt: "Fill the form for pharmacy pickup, 5 km, standard, tomorrow 10:00, name Peter, pickup Ikeja, drop-off Surulere." Say: "Now it fills the visible form without submitting."

1:30-1:50 Type: "Create that demo request." Click Confirm. Say: "It asks for confirmation, then creates only a browser-local demo request with a code."

1:50-2:00 "That is the open agentic web: one website, useful to people and agents, with clear limits. Thank you."

Upload public to YouTube, title: Naija Errand Desk - Open Agentic Web Challenge Demo
