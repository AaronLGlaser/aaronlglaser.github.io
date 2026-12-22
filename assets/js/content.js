/* ==========================================================================
   SITE CONTENT: edit this file to update the website.
   Everything on the page is rendered from this object; you should rarely
   need to touch index.html or main.js.

   Fields marked `draft: true` are placeholders that still need checking.
   While `showDraftMarkers` is true they get a dashed "verify" tag so you can
   spot them. Set it to false (or remove the drafts) before sharing the site.
   ========================================================================== */

window.SITE = {
  showDraftMarkers: false,

  profile: {
    name: "Aaron Leonard Glaser",
    shortName: "Aaron Glaser",
    affiliation: "ETH Zürich",
    tagline: "CS undergraduate exploring how intelligent agents perceive, remember, adapt, and act efficiently.",
    avatar: "", // add a photo later, e.g. "assets/img/avatar.jpg"
    // Leave url empty ("") to hide a link. draft: true shows a "verify" tag.
    links: [
      // `text` shows plain (unlinked) text, e.g. an obfuscated email address.
      { label: "Email",          icon: "mail",     text: "aglaser[at]student.ethz.ch" },
      { label: "GitHub",         icon: "github",   url: "https://github.com/AaronCodesPython" },
      { label: "X",              icon: "x",        url: "https://x.com/AaronGHG787" },
      { label: "LinkedIn",       icon: "linkedin", url: "https://www.linkedin.com/in/aaron-leonard-glaser/" },
    ],
  },

  // ---- About ("Hi there") (HTML allowed) ---------------------------------
  about: [
    `I am a Bachelor's student in Computer Science at <a href="https://ethz.ch">ETH Zürich</a>, currently on an exchange semester in the <a href="https://iiis.tsinghua.edu.cn/en/">Institute for Interdisciplinary Information Sciences (IIIS)</a> at <a href="https://www.tsinghua.edu.cn/en/">Tsinghua University</a> in Beijing. There I work as a research assistant in the embodied AI group of Prof. Chao Yu (于超), studying vision-language-action (VLA) models, sim2real transfer, and other topics in Embodied AI.`,
    `My main research interest is <strong>robot memory</strong>: how embodied agents remember what they have seen, done, and learned over long horizons (tracking object states, past interactions, and user preferences), retrieve what matters during execution, and update memory as the world changes. Alongside embodied AI, I also work on <strong>efficient language-model inference</strong>.`,
    `I am currently looking for a <strong>Bachelor's thesis</strong> (from early 2027) in robot memory, embodied AI, robot learning, or efficient inference. Feel free to reach out.`,
  ],

  // Logo row under the About text. `caption` adds text beside the image.
  logos: [
    { src: "assets/img/logo-eth.svg",      alt: "ETH Zürich",          url: "https://ethz.ch", height: 30 },
    { src: "assets/img/logo-tsinghua.svg", alt: "Tsinghua University", url: "https://www.tsinghua.edu.cn/en/", height: 52, caption: "清华大学<br>Tsinghua University" },
  ],

  // ---- Blog posts --------------------------------------------------------
  // Example entry:
  // { date: "2026-12", title: "Post title", url: "posts/my-post.html",
  //   summary: "One- or two-sentence summary.", tags: ["robot memory"] }
  blogNote: "First post coming soon.",
  blog: [
    {
      date: "2026-12",
      title: "Lento-Dex: Teaching a Code-Writing Robot Policy to Use a Dexterous Hand",
      url: "posts/lento-dex.html",
      summary: "Adapting the 27B Lento 1.0 policy to a 16-joint Allegro hand in MuJoCo by swapping one primitive, adding a 500 Hz synergy controller, and fine-tuning with LoRA and DAgger.",
      tags: ["dexterous manipulation", "embodied AI", "VLA", "LoRA"],
    },
    {
      date: "2026-12",
      title: "A Beginner's Guide to Test-Time Training and Its Applications to Robot Memory",
      url: "posts/test-time-training.html",
      summary: "An intuitive walkthrough of RoboTTT fast-weight memory layers and Y-shaped test-time adaptation for robotics.",
      tags: ["robot memory", "test-time training", "embodied AI"],
    },
  ],

  // ---- Publications: leave empty until a paper is confirmed --------------
  // Example entry:
  // { venue: "Workshop @ CoRL 2027", title: "…", authors: "<b><u>Aaron L. Glaser</u></b>, …",
  //   image: "assets/img/….png", links: [{ label: "arXiv", url: "…" }], bullets: ["…"] }
  publications: [],

  // ---- Projects ------------------------------------------------------------
  // status: "ongoing" | "exploration" | "completed"
  // kind:   "Research project" | "Research exploration" | "Course project" | "Engineering project"
  projects: [
    {
      badge: "Embodied AI",
      kind: "Research project",
      status: "completed",
      title: "Lento-Dex: Teaching a Code-Writing Robot Policy to Use a Dexterous Hand",
      url: "posts/lento-dex.html",
      context: "27B Lento 1.0 → 16-joint Allegro hand (MuJoCo) · Dec 2026",
      video: "posts/assets/lento-dex/use1.mp4",
      image: "posts/assets/lento-dex/zeroshot-tasks.png",
      links: [
        { label: "GitHub", url: "https://github.com/AaronLGlaser/dexterous_lento" },
        { label: "Blog Post", url: "posts/lento-dex.html" },
      ],
      bullets: [
        "<b>Approach.</b> Adapted the 27B Lento 1.0 code-writing policy from a two-finger gripper to a 16-joint Allegro hand in MuJoCo by swapping one primitive (<code>set_gripper</code> → <code>set_grasp</code>), adding a 500 Hz per-finger synergy controller, and patching nine passages in the system prompt.",
        "<b>Training.</b> Fine-tuned with LoRA (plus one DAgger round) and LIBERO replay using FSDP2 across 8× RTX 3090 GPUs, keeping the policy's original gripper skills intact.",
        "<b>Results.</b> Solves 32/35 held-out episodes on the three training tasks (up from 23/35 before DAgger) and 14/30 on six zero-shot tasks (vs. 5/30 for base Lento 1.0), including 12/15 on new goals and two-grasp sequences, while keeping 11/20 on LIBERO.",
      ],
    },
    {
      badge: "Robotics · ETH",
      kind: "Engineering project",
      status: "completed",
      title: "ETH Robotics Club: Autonomous Drone Racing Ground Station",
      context: "Software Engineer / Safety Lead · Jul 2025 – Sep 2026",
      image: "assets/img/drone_action_front.png",
      links: [{ label: "ETH Robotics Club", url: "https://www.ethrobotics.ch/" }],
      bullets: [
        "Built ground-station software for the <a href=\"https://www.ethrobotics.ch/\">ETH Robotics Club</a> autonomous drone racing team and served as Safety Lead.",
        "Worked on ROS 2 topic ingestion and telemetry aggregation so perception, control, safety, and hardware teams could inspect system state during testing.",
      ],
    },
  ],

  // ---- Education & experience --------------------------------------------
  education: [
    { when: "Sep 2026 – Feb 2027", title: "Research Assistant, Embodied AI", where: "Lab of Prof. Chao Yu (于超), Tsinghua University, Beijing", note: "Vision-language-action (VLA) models, instruction following, sim2real transfer, and PPO policy evaluation." },
    { when: "Sep 2026 – Feb 2027", title: "Exchange Semester", where: "<a href=\"https://iiis.tsinghua.edu.cn/en/\">Institute for Interdisciplinary Information Sciences (IIIS)</a>, Tsinghua University, Beijing", note: "Coursework in Embodied AI and Introduction to Big Data Systems." },
    { when: "Jul 2025 – Sep 2026", title: "Software Engineer / Safety Lead", where: "<a href=\"https://www.ethrobotics.ch/\">ETH Robotics Club</a>, Autonomous Drone Racing", note: "Ground-station software, ROS 2 topic ingestion, and telemetry aggregation for flight testing." },
    { when: "Sep 2024 – Aug 2027", title: "B.Sc. in Computer Science", where: "ETH Zürich, Switzerland", note: "Expected Aug 2027. Coursework in machine learning, algorithms and data structures, computer networks, probability and statistics, and systems programming." },
  ],

  // ---- Other interests ---------------------------------------------------
  interests: [
    { title: "Ping Pong", text: "I love playing Ping Pong and am always up for a match." },
    {
      title: "Spicy food",
      text: "I am a big fan of spicy food, here is some of the great food I found during the last months : )",
      images: [
        { src: "assets/img/spicy%20food/mmexport1787916689383.jpg", alt: "Spicy hot pot with chili broth and sliced beef" },
        { src: "assets/img/spicy%20food/IMG_20261125_111008096.jpg", alt: "Spicy noodles with red chilies and crushed peanuts" },
        { src: "assets/img/spicy%20food/IMG_20261130_185750165.jpg", alt: "Mala xiangguo with dried chilies, potatoes, mushrooms, and noodles" },
        { src: "assets/img/spicy%20food/wx_camera_1791800907092.jpg", alt: "Spicy chili chicken (laziji) with rice", pos: "center 65%" },
      ],
    },
  ],

  footer: "Last updated December 2026.",
};
