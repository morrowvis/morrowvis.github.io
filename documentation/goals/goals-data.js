const GOALS_MAIN = [
  "Build creative tools on one shared Rust foundation (vv-crates) so improvements carry across every app.",
  "Keep the apps feeding into each other, from mod management and editing to live exploration, rendering, and Unreal Engine export.",
  "Put the tools a job needs into one fast, offline-first environment instead of splitting work across fragile hand-offs.",
  "Automate repetitive conversions, exports, and setup through consistent CLI, scripting, and MCP interfaces while keeping human direction in control.",
  "Verify tools against real game engines, host programs, and live renders rather than guesswork.",
  "Enable one person to build, maintain, and direct projects at a scale that would be impossible by hand alone."
];
const GOALS_SECTIONS = [
  {
    title: "Morrowvis Exhibition",
    items: [
      "Showcase Morrowind mods in a new light through Morrowvis Exhibition, a packaged UE5 explorable world with no modlist required.",
      "Continually develop the project long term.",
      "Push technical boundaries with few compromises on rendering Morrowind worlds in their entirety.",
      "Integrate mods such as adventures and dungeons which can be explored separately.",
      "Focus on immersive experiences with intentional exploration paths.",
      "Implement commentary nodes that provide a guided experience and receive direct input from mod authors.",
      "Implement concepts from mods that were omitted due to technical limitations or otherwise.",
      "Showcase bonus mods outside the constraints of the modlist which have significance in Morrowind's modding history.",
      "Bring increased accessibility and exposure to modded cells.",
      "Develop the crepuscular ray plugin to enhance atmosphere.",
      "Make changes where appropriate to improve visuals.",
      "Act as a proof of concept for what's possible with this approach.",
      "Keep the workflow straightforward and elegant to allow continual expansion.",
      "Develop systems also applicable to architectural visualisations.",
      "Be a driving part of a wider vision about immersive digital spaces."
    ]
  },
  {
    title: "Why Morrowind",
    items: [
      "Impressive, diverse modded worlds that can be meaningfully transformed.",
      "One of the most compelling settings to work with.",
      "Permission friendly, cathedral aligned modding scene.",
      "Unique low poly art style that is complemented by UE5 lighting.",
      "Modded areas have taken on their own identity in terms of design and realisation, separate from official depictions.",
      "Mods add a layer of detailed world building that is unique to Morrowind.",
      "Has a proven longevity for mods and is bound to continue for many more years."
    ]
  },
  {
    title: "Vvardenworks",
    seeAlso: 'See <a href="https://github.com/morrowvis/vvardenworks">Vvardenworks</a> on GitHub.',
    items: [
      "Develop a robust, accurate framework for targeted cell JSON exports with a basis in Blender scene graph translation first and foremost.",
      "Ensure accuracy of NIF representation with some tweaks to ensure better graphical results.",
      "Develop a versatile, unified toolset within Vvardenworks to support the project as well as modders and video creators.",
      "Focus on developing useful functions such as object window, linked cells, map overlays, contours and 3d cutaways.",
      "Allow use for review and co-ordination, inspired by federated BIM projects.",
      "Support the viewing of Bethesda games, modlists (particularly from Mod Organizer 2) as well as total conversions from Morrowind to Fallout 76.",
      "Provide accessible exploration of worldspaces free from certain constraints of their engines, including installed version and memory limits.",
      "Provide prototypical support for worldspaces in Morrowind.",
      "Render Bethesda games in a way that is truer to concept than what their vanilla engines would allow.",
      "Support and simplify switching between modlists for comparisons.",
      "Maximise the use of Distant Land and LODs as a foundation for maps, overviews and orthographics.",
      "Develop a fleshed out sandbox with meaningful interactions between systems.",
      "Provide a lightweight alternative to Morrowvis Exhibition, especially for lower end hardware.",
      "Achieve fast load times, easy streaming and optimised performance, at least at medium settings.",
      "Allow easy modlist review, particularly for additions or updates along with easy integrated Distant Land generation for every game.",
      "Achieve stability throughout every game.",
      "Explore the possibilities of Rust and build a foundation for other projects.",
    ]
  },

  {
    title: "Pipeline",
    items: [
      "Maximise speed, accuracy, and ease of use when setting up UE5 levels from Morrowind's exported scene graph data.",
      "Simplify the architecture of scenes by translating NIF hierarchies into a more standard Unreal structure.",
      "Develop all-in-one buttons that set up complete worlds and interior cell levels.",
      "Make full use of the capabilities of targeted exports.",
      "Enable custom behaviours and placements that extend past Morrowind's own limitations."
    ]
  },
  {
    title: "Morrowind Modlist (See Credits)",
    items: [
      "Overhaul Vvardenfell with many areas and assets redone, while still keeping the world familiar.",
      "Avoid changing the footprint of any major city.",
      "Add more lights.",
      "Add more clutter.",
      "Include unique and atmospheric interiors.",
      'Use vanilla mods rather than <a href="https://www.nexusmods.com/morrowind/mods/49231">BCoM</a> for more control over the project.',
      "Resolve any unpatched conflicts through manual edits in Unreal."
    ]
  },
  {
    title: "Inspirations / References",
    items: [
      '<a href="https://www.youtube.com/@gregcoulthard5565/videos"> Bethesda Unreal projects by Greg Coulthard</a><span class="goal-note">MorrowindUnreal, ObliviUnreal, SkyrimUnreal, FalloutNVUnreal</span>',
      '<a href="https://www.youtube.com/watch?v=n89NFtIUWDI"> Morrowind to Elden Ring</a>',
      '<a href="https://www.nexusmods.com/games/oblivion/search?keyword=twmp"> TWMP for Oblivion</a>',
      '<a href="https://noclip.website/"> noclip.website</a>',
      '<a href="https://kida-mnesia.com/"> Radiohead - KID A MNESIA EXHIBITION</a>'
    ]
  },
  {
    title: "Game inspirations for Vvardenworks",
    items: [
      '<a href="https://store.steampowered.com/app/1229490/ULTRAKILL/">ULTRAKILL</a>',
      '<a href="https://store.steampowered.com/app/20500/Red_Faction_Guerrilla_Steam_Edition/">Red Faction Guerrilla</a>',
      '<a href="https://store.steampowered.com/app/235460/METAL_GEAR_RISING_REVENGEANCE/">METAL GEAR RISING: REVENGEANCE</a>',
      '<a href="https://store.steampowered.com/app/601150/Devil_May_Cry_5/">Devil May Cry 5</a>',
      '<a href="https://store.steampowered.com/app/3287520/NINJA_GAIDEN_2_Black/">Ninja Gaiden 2</a>',
      '<a href="https://store.steampowered.com/app/933110/Age_of_Empires_III_Definitive_Edition/">Age of Empires III</a>',
      '<a href="https://store.steampowered.com/app/2537590/Microsoft_Flight_Simulator_2024/">Microsoft Flight Simulator 2024</a>',
      '<a href="https://store.steampowered.com/app/3240220/Grand_Theft_Auto_V_Enhanced/">Grand Theft Auto V</a>',
      '<a href="https://store.steampowered.com/app/3884520/Blood_Refreshed_Supply/">Blood</a>',
      '<a href="https://store.steampowered.com/app/1852860/AMID_EVIL_The_Black_Labyrinth/">AMID EVIL - The Black Labyrinth</a>',
      '<a href="https://store.steampowered.com/app/21090/FEAR//">F.E.A.R.</a>',    
      '<a href="https://en.wikipedia.org/wiki/Black_%26_White_2">Black & White 2</a>',
      '<a href="https://en.wikipedia.org/wiki/Guitar_Hero_III:_Legends_of_Rock">Guitar Hero III: Legends of Rock</a>'
    ]
  }
];
