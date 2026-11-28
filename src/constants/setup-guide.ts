import type { GoogleApi, GuideImage, GuideStep } from "@/types";

export const SETUP_GUIDE_PATH = "/setup/";

export const SETUP_GUIDE_LABEL = "Setup guide";

export const SETUP_GUIDE_STORAGE_KEY = "goog-setup-guide-done";

const CONSOLE_URL = "https://console.cloud.google.com";

export const GOOGLE_APIS: GoogleApi[] = [
  { name: "Google Drive API", serviceId: "drive.googleapis.com" },
  { name: "Google Docs API", serviceId: "docs.googleapis.com" },
  { name: "Google Sheets API", serviceId: "sheets.googleapis.com" },
  { name: "Google Slides API", serviceId: "slides.googleapis.com" },
  { name: "Google Calendar API", serviceId: "calendar-json.googleapis.com" },
  { name: "Gmail API", serviceId: "gmail.googleapis.com" },
];

export const API_LIBRARY_URL = `${CONSOLE_URL}/apis/library`;

const SCREENSHOT_WIDTH = 1600;
const SCREENSHOT_HEIGHT = 1016;

function screenshot(
  file: string,
  alt: string,
  height = SCREENSHOT_HEIGHT,
): GuideImage {
  return {
    src: `/guides/oauth/${file}.webp`,
    alt,
    width: SCREENSHOT_WIDTH,
    height,
  };
}

export const SETUP_GUIDE_STEPS: GuideStep[] = [
  {
    id: "project",
    title: "Create a Google Cloud project",
    summary: "Your OAuth app lives in a Google Cloud project that you own.",
    link: { label: "Create a project", href: `${CONSOLE_URL}/projectcreate` },
    actions: [
      { text: "Give the project any name and click Create." },
      {
        text: "Already have a project you want to use? Select it in the project picker at the top of the console and go to the next step.",
      },
    ],
    images: [],
  },
  {
    id: "apis",
    title: "Enable the six APIs",
    summary: "Turn on the Google APIs that goog calls.",
    actions: [
      { text: "Open each API below and click Enable." },
      {
        text: "If the page shows Manage and API Enabled, that API is already on.",
      },
    ],
    showApis: true,
    images: [
      screenshot(
        "02-apis-enabled",
        "Google Drive API page showing the Manage button and the API Enabled badge",
      ),
    ],
  },
  {
    id: "consent",
    title: "Set up the consent screen",
    summary:
      "This is the Google screen you see each time you log in to an account with goog.",
    link: { label: "Open Branding", href: `${CONSOLE_URL}/auth/branding` },
    actions: [
      {
        text: "If the page asks you to get started, choose External as the audience.",
      },
      { text: "App name: any name, such as My Office Agent." },
      { text: "User support email and developer contact: your email address." },
      { text: "Leave everything else blank and save." },
    ],
    images: [
      screenshot(
        "03-app-information",
        "Branding page with the App name field filled in as My Office Agent",
        921,
      ),
    ],
  },
  {
    id: "test-users",
    title: "Add your accounts as test users",
    summary:
      "The app stays in Testing mode, so only accounts on the test user list can log in.",
    link: { label: "Open Audience", href: `${CONSOLE_URL}/auth/audience` },
    actions: [
      { text: "Under Test users, click Add users." },
      { text: "Add every Google account you plan to use with goog." },
    ],
    tip: "You can add more accounts later. Add each one here before you log in to it with goog.",
    images: [
      screenshot(
        "04-add-test-users",
        "Audience page with the External user type and the Add users button",
        909,
      ),
    ],
  },
  {
    id: "client",
    title: "Create an OAuth client",
    summary: "The client gives goog the ID and secret it signs in with.",
    link: {
      label: "Open Credentials",
      href: `${CONSOLE_URL}/apis/credentials`,
    },
    actions: [
      { text: "Click Create credentials." },
      { text: "Choose OAuth client ID." },
    ],
    images: [
      screenshot(
        "05-credentials-page",
        "Credentials page with the Create credentials button",
      ),
      screenshot(
        "06-create-credential-menu",
        "Create credentials menu with OAuth client ID highlighted",
      ),
    ],
  },
  {
    id: "desktop-app",
    title: "Choose Desktop app",
    summary: "goog runs on your computer, so it uses the Desktop app type.",
    actions: [
      { text: "Set Application type to Desktop app." },
      { text: "Enter any name, then click Create." },
    ],
    images: [
      screenshot(
        "07-app-type-dropdown",
        "Application type list with Desktop app highlighted",
      ),
      screenshot(
        "08-name-filled",
        "Create OAuth client ID form with Desktop app selected and a name filled in",
      ),
    ],
  },
  {
    id: "copy",
    title: "Copy the client ID and secret",
    summary:
      "Google shows both values in a dialog right after it creates the client.",
    actions: [
      { text: "Copy the Client ID. It ends in .apps.googleusercontent.com." },
      { text: "Copy the Client secret. It usually starts with GOCSPX-." },
      { text: "Or click Download JSON to save both in one file." },
    ],
    tip: "Google shows the client secret only once. Copy it or download the JSON before you close the dialog.",
    images: [
      screenshot(
        "09-oauth-client-created",
        "OAuth client created dialog showing the client ID, client secret and Download JSON link",
      ),
    ],
  },
  {
    id: "connect",
    title: "Connect goog",
    summary: "Give goog the client, then log in to each account once.",
    actions: [
      {
        text: "Paste the client ID and secret when goog asks for them.",
        command: "goog auth setup",
      },
      {
        text: "Or point goog at the downloaded JSON file.",
        command:
          "goog auth setup --client-secret-file ~/Downloads/client_secret_*.json",
      },
      {
        text: "Log in to an account. Your browser opens the consent screen. Run it again for each account.",
        command: "goog auth login",
      },
      {
        text: "Check that every account is listed.",
        command: "goog auth list",
      },
    ],
    images: [],
  },
];
