/* Every tunable for the CTICU pre-hire module lives here. index.html reads it and never needs editing.
   FormSubmit: start with the raw email, submit once, click the activation link FormSubmit emails you,
   then replace formSubmitId with the random ID from that email and push again. */
window.PREHIRE_CONFIG = {
  formSubmitId: "",                       // "" = no submit; candidate gets a code to email instead. Then: "scott.brickner2@med.usc.edu" for activation, then the random ID.
  subjectToken: "CTICU-PREHIRE",          // Power Automate subject filter. Keep unique to this form; no punctuation besides the hyphen.
  bankVersion: "A1",                      // Form A, bank version 1. Must match the NPD report.
  runType: "Staff pilot",                 // "Staff pilot" until HR clears pre-hire data; then "Candidate".
  fallbackEmail: "scott.brickner2@med.usc.edu", // shown if the submit fails
  unitName: "CTICU (5 West)",
  minutes: 45
};
