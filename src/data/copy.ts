export type SauceId = 'none' | 'ketchup' | 'garlic-mayo' | 'cheese' | 'chilli';

export type SauceIconKey = 'ban' | 'droplet' | 'sparkles' | 'sun' | 'flame';

export interface SauceOption {
  id: SauceId;
  name: string;
  shortName: string;
  dotColor: string;
  dabColor: string;
  dabBorder: string;
  dabHighlight: string;
  icon: SauceIconKey;
  joke: string;
}

export type FryShade = 'pale' | 'gold' | 'deep';

export interface FrySpec {
  id: number;
  label: string;
  shade: FryShade;
  leftPercent: number;
  bottomPx: number;
  heightPx: number;
  widthPx: number;
  rotateDeg: number;
  zIndex: number;
  row: 'back' | 'front';
  saltSpots: Array<{ top: string; left: string }>;
  note: string;
}

export interface StepItem {
  numeral: string;
  title: string;
  body: string;
  icon: 'droplet' | 'hand' | 'ticket';
}

export interface FinePrintItem {
  title: string;
  body: string;
  icon: 'scroll' | 'alert' | 'snowflake' | 'calendar';
}

export const SITE_META = {
  wordmark: 'One Fry Christmas',
  tagline: 'A very small, very crispy gift',
  navLinks: [
    { label: 'The bucket', href: '#bucket' },
    { label: 'Your voucher', href: '#voucher' },
    { label: 'Fine print', href: '#fine-print' },
  ],
  headerCta: 'Open your gift',
};

export const HERO_COPY = {
  pill: 'A Christmas gift, straight from the fryer',
  headlineBefore: "You've got a ",
  headlineHighlight: 'bucket',
  headlineAfter: ' of fries.',
  description:
    'No queue, no calories, no actual potato, and absolutely nothing to wrap neatly. Just twelve golden, hand-drawn fries to eat one at a time until a proper, real-life promise reveals itself further down the page.',
  primaryCta: 'Start eating',
  secondaryCta: 'See your voucher',
  giftCard: {
    toLabel: 'To:',
    toValue: 'you, specifically.',
    fromLabel: 'From:',
    fromValue: 'someone who knows about the fries.',
  },
  stickerCaloriesTop: '0',
  stickerCaloriesBottom: 'calories',
  badgeCount: '12 fries inside',
  heroImageAlt:
    'Cartoon red paper takeaway bucket overflowing with golden fries and a tiny Santa hat perched on top',
};

export const STEPS_COPY = {
  eyebrow: 'Extremely brief instructions',
  title: 'How this works',
  subtitle: 'No manual needed, though we appreciate the enthusiasm.',
  items: [
    {
      numeral: '01',
      title: 'Pick your dip',
      body: 'Choose a sauce from the line-up. Change your mind mid-bucket whenever you like — we do not judge.',
      icon: 'droplet',
    },
    {
      numeral: '02',
      title: 'Tap a fry to eat it',
      body: 'Click, tap, or press Enter on any fry poking out of the bucket. Enjoy a modest, deeply satisfying crunch.',
      icon: 'hand',
    },
    {
      numeral: '03',
      title: 'Empty the bucket',
      body: 'Finish all twelve to unwrap the voucher waiting downstairs. Yes, it is valid for actual hot chips.',
      icon: 'ticket',
    },
  ] as StepItem[],
};

export const SAUCES: SauceOption[] = [
  {
    id: 'none',
    name: 'No sauce',
    shortName: 'No sauce',
    dotColor: '#FAF3E3',
    dabColor: 'transparent',
    dabBorder: 'transparent',
    dabHighlight: 'transparent',
    icon: 'ban',
    joke: 'No sauce. Pure potato, quiet confidence, slightly intimidating.',
  },
  {
    id: 'ketchup',
    name: 'Ketchup',
    shortName: 'Ketchup',
    dotColor: '#D63B32',
    dabColor: '#D63B32',
    dabBorder: '#1F1A17',
    dabHighlight: '#F17A71',
    icon: 'droplet',
    joke: 'Ketchup. Classic, bright red, and carrying the whole team.',
  },
  {
    id: 'garlic-mayo',
    name: 'Garlic mayo',
    shortName: 'Garlic mayo',
    dotColor: '#FFF7DF',
    dabColor: '#FFF8E7',
    dabBorder: '#1F1A17',
    dabHighlight: '#FFFFFF',
    icon: 'sparkles',
    joke: 'Garlic mayo. Bold, and breath-defining.',
  },
  {
    id: 'cheese',
    name: 'Cheese sauce',
    shortName: 'Cheese sauce',
    dotColor: '#F5B841',
    dabColor: '#F5A623',
    dabBorder: '#1F1A17',
    dabHighlight: '#FFD678',
    icon: 'sun',
    joke: 'Cheese sauce. Structurally questionable, emotionally essential.',
  },
  {
    id: 'chilli',
    name: 'Chilli sauce',
    shortName: 'Chilli sauce',
    dotColor: '#A9221A',
    dabColor: '#B8261E',
    dabBorder: '#1F1A17',
    dabHighlight: '#E35E4E',
    icon: 'flame',
    joke: 'Chilli sauce. Festive warmth, with a polite warning label.',
  },
];

export const FRIES: FrySpec[] = [
  // Back row (6 tall fries fanning wider & higher so every tip is clearly tappable)
  {
    id: 1,
    label: 'Back left tall fry',
    shade: 'deep',
    leftPercent: 21,
    bottomPx: 152,
    heightPx: 152,
    widthPx: 24,
    rotateDeg: -24,
    zIndex: 8,
    row: 'back',
    saltSpots: [
      { top: '26%', left: '34%' },
      { top: '52%', left: '62%' },
    ],
    note: 'the one somebody else was saving',
  },
  {
    id: 2,
    label: 'Back mid-left golden fry',
    shade: 'pale',
    leftPercent: 32,
    bottomPx: 158,
    heightPx: 162,
    widthPx: 24,
    rotateDeg: -14,
    zIndex: 9,
    row: 'back',
    saltSpots: [
      { top: '18%', left: '60%' },
      { top: '44%', left: '30%' },
    ],
    note: 'suspiciously long — felt like a tiny Christmas bonus',
  },
  {
    id: 3,
    label: 'Back centre-left fry',
    shade: 'gold',
    leftPercent: 44,
    bottomPx: 160,
    heightPx: 168,
    widthPx: 24,
    rotateDeg: -5,
    zIndex: 10,
    row: 'back',
    saltSpots: [
      { top: '22%', left: '38%' },
      { top: '40%', left: '68%' },
    ],
    note: 'heavily salted, zero regrets',
  },
  {
    id: 4,
    label: 'Back centre-right fry',
    shade: 'deep',
    leftPercent: 56,
    bottomPx: 160,
    heightPx: 166,
    widthPx: 24,
    rotateDeg: 4,
    zIndex: 10,
    row: 'back',
    saltSpots: [
      { top: '30%', left: '52%' },
      { top: '56%', left: '30%' },
    ],
    note: 'would have mildly scorched your fingers in real life',
  },
  {
    id: 5,
    label: 'Back mid-right pale fry',
    shade: 'pale',
    leftPercent: 68,
    bottomPx: 158,
    heightPx: 158,
    widthPx: 24,
    rotateDeg: 14,
    zIndex: 9,
    row: 'back',
    saltSpots: [
      { top: '24%', left: '32%' },
      { top: '48%', left: '64%' },
    ],
    note: 'technically a vegetable, let us not overthink it',
  },
  {
    id: 6,
    label: 'Back right golden fry',
    shade: 'gold',
    leftPercent: 79,
    bottomPx: 152,
    heightPx: 148,
    widthPx: 24,
    rotateDeg: 24,
    zIndex: 8,
    row: 'back',
    saltSpots: [
      { top: '28%', left: '62%' },
      { top: '54%', left: '34%' },
    ],
    note: 'a bit bent, loads of festive character',
  },
  // Front row (6 slightly shorter staggered fries so back row always peeks cleanly above)
  {
    id: 7,
    label: 'Front left fry',
    shade: 'gold',
    leftPercent: 27,
    bottomPx: 132,
    heightPx: 102,
    widthPx: 25,
    rotateDeg: -16,
    zIndex: 14,
    row: 'front',
    saltSpots: [
      { top: '30%', left: '35%' },
      { top: '58%', left: '65%' },
    ],
    note: 'fell on the floor, five-second rule',
  },
  {
    id: 8,
    label: 'Front mid-left fry',
    shade: 'deep',
    leftPercent: 37,
    bottomPx: 136,
    heightPx: 108,
    widthPx: 25,
    rotateDeg: -8,
    zIndex: 15,
    row: 'front',
    saltSpots: [
      { top: '22%', left: '60%' },
      { top: '50%', left: '32%' },
    ],
    note: 'the crispy little end-piece everyone secretly hopes for',
  },
  {
    id: 9,
    label: 'Front centre-left fry',
    shade: 'pale',
    leftPercent: 47,
    bottomPx: 138,
    heightPx: 112,
    widthPx: 25,
    rotateDeg: -2,
    zIndex: 16,
    row: 'front',
    saltSpots: [
      { top: '25%', left: '36%' },
      { top: '54%', left: '64%' },
    ],
    note: 'quietly carrying the morale of the whole bucket',
  },
  {
    id: 10,
    label: 'Front centre-right fry',
    shade: 'gold',
    leftPercent: 57,
    bottomPx: 138,
    heightPx: 110,
    widthPx: 25,
    rotateDeg: 6,
    zIndex: 16,
    row: 'front',
    saltSpots: [
      { top: '32%', left: '56%' },
      { top: '58%', left: '28%' },
    ],
    note: 'eaten before the kettle even thought about boiling',
  },
  {
    id: 11,
    label: 'Front mid-right fry',
    shade: 'deep',
    leftPercent: 67,
    bottomPx: 135,
    heightPx: 104,
    widthPx: 25,
    rotateDeg: 14,
    zIndex: 15,
    row: 'front',
    saltSpots: [
      { top: '24%', left: '36%' },
      { top: '52%', left: '66%' },
    ],
    note: 'slightly overdone around the edges, utterly magnificent',
  },
  {
    id: 12,
    label: 'Front right fry',
    shade: 'pale',
    leftPercent: 76,
    bottomPx: 132,
    heightPx: 98,
    widthPx: 25,
    rotateDeg: 21,
    zIndex: 14,
    row: 'front',
    saltSpots: [
      { top: '28%', left: '58%' },
      { top: '56%', left: '30%' },
    ],
    note: 'the last good decision of the year',
  },
];

export const GAME_COPY = {
  eyebrow: 'The main event',
  title: 'Twelve fries. One bucket. Go.',
  soundHint:
    'Sound is optional — toggle the speaker button anytime. Zero judgement if you eat these silently under a desk.',
  soundOnLabel: 'Crunch on',
  soundOffLabel: 'Muted',
  soundBlockedLabel: 'Muted (audio blocked)',
  soundUnsupportedLabel: 'Muted (no audio)',
  bucketCrestTop: 'HOT & CRISPY',
  bucketCrestBottom: 'EST. XMAS',
  floatLabel: '+1 fry',
  toGoSuffix: 'to go',
  allGoneLabel: 'Bucket empty!',
  emptyBannerTitle: 'Clean sweep. Crumbs everywhere.',
  emptyBannerBody:
    'Your voucher below is officially unwrapped. Fancy another completely calorie-free round?',
  refillCta: 'Refill the bucket',
  jumpVoucherCta: 'Claim your voucher',
  pickerTitle: 'Pick your dip',
  pickerSubtitle: 'Tap a sauce to coat the tips of the remaining fries.',
  tastingTitle: 'Tasting notes',
  tastingSubtitle: 'Your last four fries, reviewed with undue sincerity.',
  tastingEmpty:
    'Nothing eaten yet. Tap a golden fry on the left to start your official tasting record.',
  currentSaucePrefix: 'Dip:',
};

export const VOUCHER_COPY = {
  eyebrow: 'Strictly official paperwork',
  sectionTitle: 'Your voucher',
  lockedTitle: 'Still wrapped up',
  lockedBodyPrefix: 'Polite notice:',
  lockedBodyMiddle: 'left to eat before this unlocks.',
  lockedBodySingular: 'fry',
  lockedBodyPlural: 'fries',
  lockedButton: 'Back to the bucket',
  unlockedBadge: 'Unlocked',
  lockedBadge: 'Locked',
  voucherEyebrow: 'Merry Christmas • Keep This Bit',
  voucherNo: 'Voucher No. 001',
  unlockedTitle: 'One real bucket of fries',
  finePrint:
    'Redeemable once in person for one actual, steaming, properly salted bucket of fries (or chips, depending on the postcode). No awkward receipt, no expiry panic, and sharing is warmly encouraged though never legally enforced.',
  cells: [
    { label: 'Bearer', value: 'You, obviously' },
    { label: 'Expires', value: 'Never, at all' },
  ],
  codeLabel: 'Coupon code',
  code: 'FRY—XMAS—26',
  imageAlt:
    'Cartoon red paper takeaway bucket of golden fries tied with a festive red ribbon and blank cream gift tag',
  locationNote:
    'No specific location is required — valid wherever the nearest decent fryer happens to be.',
};

export const NOTE_COPY = {
  badge: 'open before fries',
  salutation: 'Dear you,',
  paragraphs: [
    'I could not fit a deep fryer into an envelope, and Royal Mail took a fairly dim view of posting hot chips, so I did the next most sensible thing and wrapped a bucket of them in a link.',
    'Thank you for being the sort of person who makes an ordinary Tuesday feel a bit lighter. Consider this your official reminder to eat the good snacks, skip the soggy ones, and claim your real-life bucket whenever you say the word.',
  ],
  signOff: 'With warmth and extra salt,',
  signature: 'your Secret Santa',
};

export const SHARE_COPY = {
  eyebrow: 'Pass the paper',
  title: 'Send it back',
  body: 'The link itself is the wrapping paper. Copy it to save your keepsake for a rainy day, or send it straight back to whoever owes you chips.',
  buttonCopy: 'Copy the link',
  buttonCopied: 'Link copied',
  copiedConfirmation:
    'Copied to your clipboard. Zero sellotape required.',
  fallbackConfirmation:
    'Automatic copying was politely blocked by your browser — highlight the link above and copy it manually.',
};

export const FINE_PRINT_COPY = {
  eyebrow: 'Unreasonably small print',
  title: 'The small print',
  subtitle: 'Because every respectable gift comes with unnecessary disclosures.',
  items: [
    {
      title: 'Terms & conditions',
      body: 'Valid for one genuine bucket of fries. Salt level is negotiable; mayonnaise politics are between you and the counter. Sharing is encouraged, never enforced.',
      icon: 'scroll',
    },
    {
      title: 'Allergens',
      body: 'Contains pixels, mild sentimentality and traces of Christmas. Prepared in a browser that also handles biscuits.',
      icon: 'alert',
    },
    {
      title: 'Storage',
      body: 'Keep away from cold fries, damp paper bags, and anyone who says "can I just nick one" before lifting seven.',
      icon: 'snowflake',
    },
    {
      title: 'Best before',
      body: 'Never — this gift does not expire. Equally acceptable on Boxing Day, in mid-July, or during a bleak Thursday drizzle.',
      icon: 'calendar',
    },
  ] as FinePrintItem[],
};

export const FOOTER_COPY = {
  closingLine:
    'Made with love, salt and a slightly unreasonable amount of enthusiasm. Happy Christmas.',
};
