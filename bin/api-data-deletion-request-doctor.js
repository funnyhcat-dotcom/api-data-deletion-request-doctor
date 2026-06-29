#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditDataDeletionRequestDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-data-deletion-request-doctor

Audit data deletion / erasure request API docs for flow, identity verification, scope, exceptions, timelines, statuses, examples, confirmations, backups, audit logs, webhooks, auth, and privacy law context.

Usage:\n  api-data-deletion-request-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditDataDeletionRequestDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-data-deletion-request-doctor: ${e.message}`);process.exit(2)}
