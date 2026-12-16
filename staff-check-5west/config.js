/* Every tunable for the 5 West Staff Confidence Check. index.html reads it and never needs editing.
   To open a release: set activeRelease. FormSubmit: raw email first, click the activation link, then swap in the random ID. */
window.STAFF_CONFIG = {
  activeRelease: "R1",                     // "R1" (Q2 2027) or "R2" (Q4 2027, with annual skills)
  releases: {
    R1: { label: "Q2 2027", title: "The first 12 hours", focus: [3, 4, 5] },
    R2: { label: "Q4 2027", title: "Rhythm, drips and breathing", focus: [7, 6, 8] }
  },
  bankVersion: "B1",                       // Form B, version 1. Must match the NPD dashboard.
  submitMode: "http",                      // "http" = Power Automate HTTP trigger (primary); "formsubmit" = FormSubmit fallback
  httpUrl: "",                             // paste the flow's HTTP POST URL here
  httpToken: "sc-33ca037cd3b5",                  // the flow rejects posts without this token (a junk filter, not a password)
  formId: "staffcheck",
  formSubmitId: "",                        // only used when submitMode is "formsubmit"
  subjectToken: "CTICU-STAFFCHECK",        // Power Automate subject filter; unique to this form
  fallbackEmail: "scott.brickner2@med.usc.edu",
  hubBase: "https://scottbrickner.github.io/5west-knowledge-hub/"
};
