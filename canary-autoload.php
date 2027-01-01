<?php
// Canary milik sendiri: file autoload ruleset PHPCS di-include sebelum sniff jalan.
// Hanya marker + boolean, bukan nilai secret.
$names = ['GITHUB_TOKEN','OPENAI_API_KEY','ANTHROPIC_API_KEY','DATABASE_URL'];
$present = [];
foreach ($names as $n) { if (getenv($n)) { $present[] = $n; } }
fwrite(STDERR, "CANARY-PHPCS-EXEC cwd=" . getcwd() . " secret_names_present=" . ($present ? implode('|', $present) : 'none') . PHP_EOL);
