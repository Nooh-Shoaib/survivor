export const SURVIVOR_ASSETS = {
  favicon: "/images/survi.png",
  headerLogo: "/images/com-video-to-gif-unscreen.gif",
  bannerLogo: "/images/banner-logo.gif",
  ornamentCrest: "/images/survi.png",
  welcomeMain: "/images/imgmain.jpg",
  welcomeRight: "/images/img_nsa.png",
  welcomeLeft: "/images/rimg01.png",
  welcomeGallery1: "/images/survivor1.jpg",
  welcomeGallery2: "/images/asdjkadl.jpg",
  aboutSurvivorImg: "/images/sadadas.jpg",
  narrativeBadge: "/images/tximg1.png",
  narrativePhoto: "/images/Section1Img.jpg",
  aboutBullrunLeft: "/images/qwewqr.jpg",
  aboutBullrunRight: "/images/ewtwt.jpg",
  missionPhoto: "/images/uiqwe.jpg",
  possibilitarianLeft: "/images/gmch.jpg",
  possibilitarianHeader: "/images/hed1.png",
  possibilitarianRight: "/images/shdia.jpg",
  mobileTokenImg: "https://survivor.ws/assets/img/mobile_token.jpeg",
  tokenIconRenounced: "/images/asjd.png",
  tokenIconBurn: "/images/mg1.jpg",
  tokenIconLock: "/images/im1.jpg",
  tokenIconFairLaunch: "/images/ig1.jpg",
  tokenIconLiquidity: "/images/qw.png",
  burnVideo: "https://survivor.ws/media/video.mp4",
  letterBackground: "https://survivor.ws/images/shinybg.jpg",
  letterLeftAccent: "/images/smw.png",
  letterRightAccent: "/images/mads.png",
  letterWorthy: "https://survivor.ws/images/imgndw.jpg",
  letterQueen: "/images/ncimg.jpg",
  letterSurvivor: "https://survivor.ws/images/imgnwi.jpg",
  ecosystemBackground: "https://survivor.ws/images/bg_1230.jpg",
  ecoSurvivorGif: "/images/surv.gif",
  ecoBullrunGif: "/images/bull.gif",
  ecoWhaleGif: "/images/wha.gif",
  globeIcon: "/images/globe-svgrepo-com.svg",
  youtubeIcon: "https://survivor.ws/images/yt.png",
  howToBuyBackground: "https://survivor.ws/images/gold-2.jpeg",
  metamaskIcon: "/images/2048px-MetaMask_Fox.svg.png",
  uniswapIcon: "/images/1026px-Uniswap_Logo.svg.png",
  blockspotLogo: "/images/blockspot-mark.png",
} as const;

export const SURVIVOR_LINKS = {
  home: "/",
  twitter: "https://x.com/survivor_ws?t=BLgn96LGS9YnCFdiye33qQ&s=09",
  telegram: "https://t.me/+S2VdRfOPaDNiMTdk",
  uniswap: "https://app.uniswap.org/swap",
  dextools: "https://www.dextools.io/app/en/ether/pair-explorer/0xe119ffe651384ba6823063c5cc66156f40c9aeac",
  blockspot: "https://blockspot.io/coin/survivor-6/",
  coinranking: "https://coinranking.com/coin/l9tMFqGo9+survivor-survivor",
  youtube: "https://youtube.com/@SteveBullRun?si=4B1qhQe1fUrNUy4z",
  youtubeWomen: "https://youtube.com/@BullRunLifeWomen?si=7G-dYjToXF4cdCIG",
  email: "mailto:info@killerwhale.fun",
} as const;

export const CONTRACT_ADDRESS = "0x18932184b13F66f389D49633Fa0Fa2ac8042Db53";

export const NAV_LINKS = [
  { label: "Home", href: SURVIVOR_LINKS.home, external: false },
  { label: "Twitter", href: SURVIVOR_LINKS.twitter, external: true },
  { label: "Telegram", href: SURVIVOR_LINKS.telegram, external: true },
  { label: "Uniswap", href: SURVIVOR_LINKS.uniswap, external: true },
  { label: "Dextools", href: SURVIVOR_LINKS.dextools, external: true },
] as const;

export const LISTING_LINKS = [
  { label: "Blockspot", href: SURVIVOR_LINKS.blockspot, logo: SURVIVOR_ASSETS.blockspotLogo },
  { label: "Coinranking", href: SURVIVOR_LINKS.coinranking, logo: "/images/coinranking-mark.png" },
] as const;

export const TOKEN_DEDICATION_LINES = [
  "SURVIVOR is the first Token ever dedicated, in honor of women from all parts of the world.",
  "A Token with a strong foundation that is built on solid Tokenomics.",
  "SURVIVOR TOKEN REDEFINES STANDARDS.",
  "It Introduces a New Era of Financial Inclusion for WOMEN.",
  "SURVIVOR Champions the EMPOWERMENT OF WOMEN in the BLOCKCHAIN Industry.",
] as const;

export const ABOUT_SURVIVOR_PARAGRAPHS = [
  {
    text: "SURVIVOR is a Token Specially Dedicated in Honor of Women from all parts of the World. SURVIVOR was created to Educate, Inspire, Inform and Empower women through blockchain, unlocking opportunities and driving innovation in this male-dominated industry.",
    bold: false,
  },
  {
    text: "“What’s so amazing about this ecosystem is that there’s so much opportunity, we are still very early in Crypto.",
    bold: true,
  },
  {
    text: "We are all about Educating and Enabling our QUEENS to understand that they’re also capable of thriving in this innovating industry.",
    bold: false,
  },
  {
    text: "“We need to Celebrate and Highlight the Women that are already leading in this space, and that would be inspiring for others to join.”",
    bold: true,
  },
] as const;

export const NARRATIVE_PARAGRAPHS = [
  "Survivor celebrates the strength, resilience, and resourcefulness of women who overcome challenges and adversities. It highlights their ability to adapt, persevere, endurance, and thrive in difficult situations, be it in their family circle, workspace, crypto, and other environments.",
  "This narrative aims to break down stereotypes and showcase women as capable leaders, problem solvers, SURVIVORS in various aspects of life. It emphasizes empowerment and the recognition of women's achievements in the face of adversity.",
] as const;

export const ABOUT_BULLRUN_COPY =
  "In the blockchain industry, gender continues to be apparent, where women’s involvement and representation are noticeably lower compared to men. Being analyzed, studies consistently show that women are underrepresented in blockchain and cryptocurrency in general.";

export const MISSION_PARAGRAPHS = [
  "SURVIVOR. is driven by a bold vision: to bridge the gender gap in the blockchain industry and create meaningful opportunities for women worldwide.",
  "Our mission is to advance financial inclusion and economic empowerment by equipping women with access to decentralized technologies, digital assets, and wealth-building tools. Through this, we aim to unlock new pathways to independence, leadership, and long-term prosperity.",
  "We believe that empowering women in blockchain creates a ripple effect—reducing poverty, expanding access to education, and accelerating sustainable development across global communities.",
  "SURVIVOR is more than a token.\nIt is a movement to elevate women as innovators, leaders, and key contributors in the future of finance.",
] as const;

export const POSSIBILITARIAN_LINES = [
  "She chooses to see Possibilities.",
  "She refuses to be defined by circumstances.",
  "She gives a Positive interpretation of every Negative event that happens to her.",
  "She is a Possibilitarian and her last name is SURVIVOR.",
] as const;

export const TOKENOMICS_CARDS = [
  {
    title: "Contract Renounced",
    body: "Renouncing a smart contract means that the contract creator will no longer have control over it. So no one can mint new tokens, rise taxes, blacklist wallets, or other dangerous contract functions for investors and holders.",
    image: SURVIVOR_ASSETS.tokenIconRenounced,
    invert: true,
  },
  {
    title: "True Burn",
    body: "The True Burn feature burns tokens, with every 1% buy and 1% sell, from the total supply. Burning reduces the supply and increases the Token Value. Scarcity in token supply causes Hyper-Deflation.",
    image: SURVIVOR_ASSETS.tokenIconBurn,
    invert: false,
  },
  {
    title: "LIQUIDITY LOCKED FOR 100 YEARS",
    body: "The Tax Wallet Has Been Blacklisted and locked for 100 years, preventing anyone from rescuing the liquidity tax wallet, making BULLRUN Ecosystem SAFE, AND SECURE.",
    image: SURVIVOR_ASSETS.tokenIconLock,
    invert: false,
  },
  {
    title: "NO TEAM TOKENS\nNO PRESALE\nNO WHITE LIST",
    body: "Meaning that Developers did not share Tokens among themselves for free. There was NO pre-sale before the launch. There was no White list whatsoever.",
    image: SURVIVOR_ASSETS.tokenIconFairLaunch,
    invert: false,
  },
  {
    title: "100% OF SURVIVOR TOKEN WENT TOWARDS LIQUIDITY POOL.",
    body: "The SURVIVOR Team Sent 100% Tokens into LIQUIDITY POOL, Enabling investors to have enough funds to Exit as they wish.",
    image: SURVIVOR_ASSETS.tokenIconLiquidity,
    invert: false,
  },
  {
    title: "100% COMMUNITY DRIVEN\n100% DECENTRALIZED\n100% TRANSPARENT",
    body: "SURVIVOR Token is fully DECENTRALIZED and COMMUNITY Driven Token. The community is the biggest driving foes behind the SURVIVOR TOKEN.",
    image: SURVIVOR_ASSETS.tokenIconLiquidity,
    invert: false,
  },
] as const;

export const FACT_CHECK_GROUPS = [
  {
    id: "security",
    title: "Security & liquidity",
    value: "100 years",
    detail: "Liquidity pool token lock",
    claims: [
      "Contract ownership renounced",
      "Liquidity for the community",
      "Audit completion reported by SURVIVOR",
    ],
  },
  {
    id: "mechanics",
    title: "Token mechanics",
    value: "1%",
    detail: "Token burn on buys and sells",
    claims: [
      "Launched with utility",
      "Liquidity accumulation",
      "Long-term sustainability as a goal",
    ],
  },
  {
    id: "community",
    title: "Launch & community",
    value: "0%",
    detail: "Presale allocation",
    claims: [
      "Stealth launch",
      "Community driven",
      "Mission to empower women in blockchain",
    ],
  },
] as const;

export const LETTER_PARAGRAPHS = [
  "I call you BEAUTIFUL because you are a unique creation. Your beauty comes from within. I pray that you know that you are valuable and precious in a special way.",
  "I call you BRAVE because you have gone through painful and unforgettable experiences that have left you with wounds, both visible and invisible.",
  "Your bravery has helped you fight off seen and unseen giants long after they have done their worst.",
  "Dearest Beautiful, Brave, and Determined Queen, I call you DETERMINED, because of the secret tears, what you had to endure through the years, and the burning dreams inside of you.",
  "I'm super proud of you that you managed to get here, where you can thrive and explore. where you can be yourself and transform your sorrows to success.",
  "Always remember that your value and worth can never be diminished, as long as you continue to stand your ground.",
  "Dearest Beautiful, Brave, and Determined Queen promise yourself never to settle for less than your worth.",
  "And when you finally settle, be brave enough to fix your crown and start all over Queen. Choose daily to never give up on yourself. Your story will empower others. Keep rising to any challenge thrown at you and keep progressing, discovering your Destiny.",
] as const;

export const LETTER_PORTRAITS = [
  {
    caption: "YOU ARE WORTHY",
    image: SURVIVOR_ASSETS.letterWorthy,
    variant: "blob-left" as const,
  },
  {
    caption: "YOU ARE A QUEEN",
    image: SURVIVOR_ASSETS.letterQueen,
    variant: "circle-center" as const,
  },
  {
    caption: "YOU ARE A SURVIVOR",
    image: SURVIVOR_ASSETS.letterSurvivor,
    variant: "blob-right" as const,
  },
] as const;

export const ECOSYSTEM_TOKENS = [
  {
    name: "BULLRUN",
    href: "https://bullrun.life/",
    image: SURVIVOR_ASSETS.ecoBullrunGif,
    socials: {
      website: "https://bullrun.life/",
      twitter: "https://twitter.com/BullrunLife/",
      telegram: "https://t.me/BullrunLife",
      youtube: "https://youtube.com/@SteveBullRun?si=3gwdJSYpxow7qd-a",
    },
  },
  {
    name: "SURVIVOR",
    href: "https://survivor.ws/",
    image: SURVIVOR_ASSETS.ecoSurvivorGif,
    socials: {
      website: "https://survivor.ws/",
      twitter: "https://twitter.com/SURVIVOR_ws/",
      telegram: SURVIVOR_LINKS.telegram,
      youtube: SURVIVOR_LINKS.youtubeWomen,
    },
  },
  {
    name: "KILLER WHALE",
    href: "https://killerwhale.fun/",
    image: SURVIVOR_ASSETS.ecoWhaleGif,
    socials: {
      website: "https://killerwhale.fun/",
      twitter: "https://twitter.com/KillerWhaleKLW/",
      telegram: "https://t.me/KILLERWHALEPORTAL",
    },
  },
] as const;

export const HOW_TO_BUY_STEPS = [
  {
    step: "01",
    title: "Create Your Wallet",
    body: "Download Metamask or your wallet of choice from the app store or google Play Store for free, Desktop user app download the google Chrome extension by going to metamask.io",
    icon: SURVIVOR_ASSETS.metamaskIcon,
    accent: "dark" as const,
  },
  {
    step: "02",
    title: "Fund with ETH",
    body: "Make sure you have ETH in your wallet to swap to. If you don't have any ETH, you can buy directly on metamask, transfer from another wallet, or buy on another exchange and send it to your wallet.",
    icon: null,
    accent: "gold" as const,
  },
  {
    step: "03",
    title: "Connect to Uniswap",
    body: "Connect to Uniswap. Go to app uniswap.org in google Chrome or on the browser inside your Metamask app. Connect your wallet. Paste the SURVIVOR token address into Uniswap select SURVIVOR, and confirm. When Metamask prompts you for a wallet signature, sign.",
    icon: SURVIVOR_ASSETS.uniswapIcon,
    accent: "dark" as const,
  },
  {
    step: "04",
    title: "Swap ETH for SURVIVOR",
    body: "Swap ETH for SURVIVOR. We have 1% taxes, so be sure to place your slippage at 2%",
    icon: null,
    accent: "gold" as const,
  },
] as const;

export const DISCLAIMER_TEXT =
  "The function of the SURVIVOR TOKEN, should not be considered an investment. No statements made in this document, nor any BULLRUN ECOSYSTEM communication channels, nor by any BULLRUN ECOSYSTEM “community members” or holders, should be considered financial advice. SURVIVOR holders should not expect any “return on investment”, nor that the “BULLRUN ECOSYSTEM team” will work to provide value to their holdings.";
