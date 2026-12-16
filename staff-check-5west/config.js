/* Every tunable for the 5 West Staff Confidence Check. index.html reads it and never needs editing.
   To open a release: set activeRelease. FormSubmit: raw email first, click the activation link, then swap in the random ID. */
window.STAFF_CONFIG = {
  activeRelease: "R1",                     // "R1" (Q2 2027) or "R2" (Q4 2027, with annual skills)
  releases: {
    R1: { label: "Q2 2027", title: "The first 12 hours", focus: [3, 4, 5] },
    R2: { label: "Q4 2027", title: "Rhythm, drips and breathing", focus: [7, 6, 8] }
  },
  bankVersion: "B1",                       // Form B, version 1. Must match the NPD dashboard.
  formSubmitId: "",                        // "" = no submit; nurse gets a code to email instead
  subjectToken: "CTICU-STAFFCHECK",        // Power Automate subject filter; unique to this form
  fallbackEmail: "scott.brickner2@med.usc.edu",
  hubBase: "https://scottbrickner.github.io/5west-knowledge-hub/"
};
