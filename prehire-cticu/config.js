/* Every tunable for the CTICU pre-hire module lives here. index.html reads it and never needs editing.
   FormSubmit: start with the raw email, submit once, click the activation link FormSubmit emails you,
   then replace formSubmitId with the random ID from that email and push again. */
window.PREHIRE_CONFIG = {
  submitMode: "http",                     // "http" = Power Automate HTTP trigger (primary); "formsubmit" = FormSubmit fallback
  httpUrl: "",                            // paste the flow's HTTP POST URL here (…environment.api.powerplatform.com…)
  httpToken: "ph-b683356101a9",                 // the flow rejects posts without this token (a junk filter, not a password: it's public)
  formId: "prehire",
  formSubmitId: "",                       // "" = no submit; candidate gets a code to email instead. Then: "scott.brickner2@med.usc.edu" for activation, then the random ID.
  subjectToken: "CTICU-PREHIRE",          // Power Automate subject filter. Keep unique to this form; no punctuation besides the hyphen.
  bankVersion: "A2",                      // Form A, bank version 2 (adds ICU foundations). The NPD report scores A1 and A2.
  runType: "Staff pilot",                 // "Staff pilot" until HR clears pre-hire data; then "Candidate".
  fallbackEmail: "scott.brickner2@med.usc.edu", // shown if the submit fails
  unitName: "CTICU (5 West)",
  minutes: 45
};
