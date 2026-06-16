export const APP = {
  NAME: "Pulse",
  TAGLINE: "Interview Security Platform",
  FULL_NAME: "Pulse Security",
  COPYRIGHT: "Pulse Security. All rights reserved.",
} as const;

export const SPLASH = {
  LOADING: "Initializing secure environment...",
} as const;

export const WELCOME = {
  TITLE: "Welcome to Pulse Security",
  DESCRIPTION:
    "Pulse validates your interview environment to ensure a secure and fair experience. Before proceeding, your system will be scanned to verify compliance with interview requirements.",
  START_BUTTON: "Start Verification",
} as const;

export const REQUIREMENTS = {
  TITLE: "Interview Requirements",
  DESCRIPTION:
    "Please review and accept the following requirements before proceeding with your interview.",
  ACCEPT_BUTTON: "Accept & Continue",
  BACK_BUTTON: "Back",
  ITEMS: [
    {
      title: "Single Monitor Only",
      description:
        "Only one monitor is allowed during the interview. Additional displays must be disconnected.",
      icon: "monitor",
    },
    {
      title: "No Virtual Machines",
      description:
        "Virtual machines are prohibited. The interview must run on your native operating system.",
      icon: "vm",
    },
    {
      title: "No Screen Sharing",
      description:
        "Screen sharing applications must be closed. This includes Zoom, Meet, Teams, and similar tools.",
      icon: "screen-share",
    },
    {
      title: "No Remote Desktop",
      description:
        "Remote desktop tools are prohibited. This includes TeamViewer, AnyDesk, Chrome Remote Desktop, and similar.",
      icon: "remote",
    },
    {
      title: "Follow Guidelines",
      description:
        "You must follow all interview guidelines provided by your proctor or interview administrator.",
      icon: "guidelines",
    },
    {
      title: "Active Monitoring",
      description:
        "Security monitoring remains active throughout the entire interview session.",
      icon: "monitoring",
    },
  ],
} as const;

export const LOGIN = {
  TITLE: "Sign In",
  DESCRIPTION:
    "Enter your credentials to access your interview session.",
  EMAIL_LABEL: "Email",
  EMAIL_PLACEHOLDER: "you@example.com",
  PASSCODE_LABEL: "Passcode",
  PASSCODE_PLACEHOLDER: "Enter your 4-digit passcode",
  PASSCODE_LENGTH: 4,
  SUBMIT_BUTTON: "Login",
  ERROR_INVALID_EMAIL: "Please enter a valid email address.",
  ERROR_INVALID_PASSCODE: "Passcode must be exactly 4 digits.",
  ERROR_GENERIC: "Invalid credentials. Please try again.",
} as const;

export const DASHBOARD = {
  TITLE: "Interview Dashboard",
  SCAN_BUTTON: "Start Scan",
  SCAN_BUTTON_DESCRIPTION: "Begin environment verification scan",
  CARDS: {
    CANDIDATE_STATUS: "Candidate Status",
    INTERVIEW_READINESS: "Interview Readiness",
    SYSTEM_STATUS: "System Status",
    ENVIRONMENT_SCORE: "Environment Score",
    CONNECTED_DISPLAYS: "Connected Displays",
    SECURITY_CHECKS_PASSED: "Security Checks Passed",
    LAST_VERIFICATION: "Last Verification",
    SCAN_ATTEMPTS: "Scan Attempts",
    SECURITY_HEALTH: "Security Health",
  },
} as const;

export const SCAN = {
  TITLE: "Scanning Environment",
  DESCRIPTION:
    "Validating your system for interview readiness. This process checks your environment against security requirements.",
  STAGES: {
    initializing: { label: "Initializing Scan", description: "Preparing security scan modules" },
    detecting_displays: { label: "Detecting Displays", description: "Checking connected display configurations" },
    scanning_virtualization: { label: "Scanning Virtualization", description: "Detecting virtual machine environments" },
    checking_remote_desktop: { label: "Checking Remote Desktop Tools", description: "Scanning for remote desktop applications" },
    checking_screen_sharing: { label: "Checking Screen Sharing Applications", description: "Detecting screen sharing software" },
    validating_environment: { label: "Validating Environment", description: "Performing comprehensive environment validation" },
    finalizing: { label: "Finalizing Report", description: "Compiling scan results and recommendations" },
  },
  CANCELLED: "Scan cancelled.",
  ERROR: "An error occurred during the scan.",
} as const;

export const SCAN_RESULTS = {
  TITLE: "Scan Results",
  PASSED_TITLE: "Environment Ready",
  FAILED_TITLE: "Issues Detected",
  FAILED_DESCRIPTION:
    "The following issues require your attention before the interview can proceed.",
  RESCAN_BUTTON: "Rescan",
  FIX_ISSUES_BUTTON: "Fix Issues",
  CONTINUE_BUTTON: "Continue",
} as const;

export const READY = {
  TITLE: "Environment Ready",
  DESCRIPTION: "Your system has passed all security checks and is ready for the interview.",
  VERIFICATION_SUMMARY: "Verification Summary",
  DISCLAIMER:
    "This system continues scanning the operating system in real time during the interview. Please follow all interview guidelines.",
  START_BUTTON: "Start Interview",
  CHECKS_PASSED: "checks passed",
  COMPLETED_AT: "Completed at",
} as const;

export const INTERVIEW = {
  TITLE: "Interview Active",
  VERIFIED: "Candidate Verified",
  TIMER_LABEL: "Elapsed Time",
  MONITORING: {
    DISPLAY: { label: "Display Monitoring", description: "Monitoring connected displays" },
    ENVIRONMENT: { label: "Environment Validation", description: "Validating system environment" },
    SECURITY: { label: "Security Heartbeat", description: "Active security heartbeat" },
    VIRTUALIZATION: { label: "Virtualization Monitoring", description: "Monitoring for VM activity" },
  },
  LIVE_FEED_TITLE: "Live Activity Feed",
  END_BUTTON: "End Interview",
} as const;

export const COMPLETE = {
  TITLE: "Thank You",
  DESCRIPTION: "Interview session completed successfully.",
  SUBTITLE: "Your responses have been recorded and submitted.",
  CLOSING: "This window will close automatically.",
  REDIRECT_DELAY_MS: 5000,
} as const;

export const ERRORS = {
  SESSION_EXPIRED: "Your session has expired. Please log in again.",
  SCAN_FAILED: "The environment scan failed. Please try again.",
  INTERVIEW_ERROR: "An error occurred during the interview.",
  NETWORK_ERROR: "A network error occurred. Please check your connection.",
} as const;
