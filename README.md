# Automatio workflow for Tines 3B

**Exploited vulnerability brief**: every working day it reads the [CISA catalog of known exploited vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), keeps the new entries for the products you run, lets an [Automatio](https://automatio.ai) agent research each one, and puts out one message: which versions are affected, which version has the fix, what helps until then, and what to look for.

A part of a real message, from 31 December 2026:

```
CISA lists 1 vulnerability that is used in attacks right now:
- CVE-2026-160777 Halo Service Solutions HaloPSA: due 2027-01-03

Affected: all versions before 2.250.115 (stable) and beta builds before 2.264.9.
Fix: stable 2.250.115 or beta 2.264.9 (released 28 December 2026).
```

## Set up

1. Download `exploited-vulnerability-brief.zip` from the [releases](https://github.com/automatio-co/automatio-tines/releases). In Tines 3B, open the chat, add the file and ask for it to be imported as a workflow. With the command line tool: `3b api "/api/v1/workflows/import?space_id=<your space>" --input exploited-vulnerability-brief.zip -H "Content-Type: application/zip"`.
2. Create an API key at [automatio.ai/integrations](https://automatio.ai/integrations?tab=api-keys) and tick **Agent runs**. A new Automatio account starts with 1,000 free credits, no card needed. Each task uses credits: in our test 181 for one entry and 234 for five. Prices: [automatio.ai/pricing](https://automatio.ai/pricing).
3. In Tines, add a connector of the type **API key** for `https://automatio.ai/api/v1/` and connect it to the step **Research with Automatio**.
4. Write the products you run into `settings.json` of the step **Find new entries**.
5. Link the step **Write the message** to one that posts to your chat or sends mail, and publish.

The [readme of the workflow](Exploited%20vulnerability%20brief/README.md) has the details of the connector and says how each step works.

## Test

`bun test` checks which entries are picked and how the message is written. The workflow itself ran in a Tines 3B tenant on 31 December 2026, with the real catalog and real tasks: one entry by hand, five entries like the schedule does it, and once more to see that entries that were in a message start nothing.

Help: support@automatio.ai or an [issue](https://github.com/automatio-co/automatio-tines/issues). MIT License. Tines is a trademark of its owner. This workflow is made by Automatio, not by Tines.
