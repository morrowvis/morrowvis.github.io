function inGroup(group, blocks) {
  return blocks.map(function (block) { return Object.assign({ group: group }, block); });
}

const CREDITS = [
  { category: "New Lands", items: [
    ["Tamriel Rebuilt", "https://www.nexusmods.com/morrowind/mods/42145"],
    ["Tamriel Rebuilt Border", "https://www.nexusmods.com/morrowind/mods/56462"],
    ["Solstheim - Tomb of the Snow Prince", "https://www.nexusmods.com/morrowind/mods/46810"],
    ["Project Cyrodiil", "https://www.nexusmods.com/morrowind/mods/44922"],
    ["Project Hammerfell", "https://www.project-tamriel.com/viewforum.php?f=273&sid=0bf61400309f7718e7007cc7ae625b12"],
    ["Skyrim Home Of The Nords", "https://www.nexusmods.com/morrowind/mods/44921"],
    ["High Rock 427", "https://www.project-tamriel.com/viewforum.php?f=36&sid=0bf61400309f7718e7007cc7ae625b12"],
    ["Padomaic Isles", "https://www.project-tamriel.com/viewforum.php?f=227"],
    ["Lyithdonea - The Azurian Isles", "https://www.nexusmods.com/morrowind/mods/43749"]
  ], note: "Morrowvis is not associated with Tamriel Rebuilt or Project Tamriel and no material from this project is to be taken as official promotion material." },

  ...inGroup("Overhauls, Locations, Additions by City/Settlement", [
    { category: "Ald'ruhn", items: [
      ["Ald'ruhn", "https://www.nexusmods.com/morrowind/mods/50120"],
      ["Ald Skar Inn Overhaul", "https://www.nexusmods.com/morrowind/mods/54495"],
      ["Of Bones and Barbarians - An Ald Ruhn Blacksmith", "https://www.nexusmods.com/morrowind/mods/53732"],
      ["Ald'ruhn-under-Skar", "https://www.nexusmods.com/morrowind/mods/50332"],
      ["Redoran Council Overhall", "https://www.nexusmods.com/morrowind/mods/49817"]
    ]},
    { category: "Ald Velothi", items: [
      ["Properly cluttered Ald Velothi", "https://www.nexusmods.com/morrowind/mods/48811"]
    ]},
    { category: "Almalexia", items: [
      ["Kalinter's Miscellaneous Mod Box", "https://www.nexusmods.com/morrowind/mods/53398"],
      ["Almalexia Splendor", "https://www.nexusmods.com/morrowind/mods/52046"]
    ]},
    { category: "Balmora", items: [
      ["Balmora Rooftop Apartments", "https://www.nexusmods.com/morrowind/mods/47974"],
      ["Concept art Hlaalu Balconies", "https://www.nexusmods.com/morrowind/mods/48667"],
      ["Kilcunda's Balmora", "https://www.nexusmods.com/morrowind/mods/44149"],
      ["Balmora Outskirts - Stoneflower trading post", "https://www.nexusmods.com/morrowind/mods/54534"],
      ["Balmora Temple Redone", "https://www.nexusmods.com/morrowind/mods/52724"],
      ["Balmora Underworld", "https://www.nexusmods.com/morrowind/mods/42448"],
      ["Balmora Arches and a Waterfall", "https://www.nexusmods.com/morrowind/mods/53386"],
      ["Caius' Rooftop Renovations", "https://www.nexusmods.com/morrowind/mods/50272"],
      ["Even Seedier Eight Plates", "https://www.nexusmods.com/morrowind/mods/49236"]
    ]},
    { category: "Bodrum", items: [
      ["Bodrum Guild of Mages", "https://www.nexusmods.com/morrowind/mods/56308"],
    ]},
    { category: "Caldera", items: [
      ["Caldera Governors Manor Redone", "https://www.nexusmods.com/morrowind/mods/53220"],
      ["Tamrielic Treasures - A Caldera shop with mannequins", "https://www.nexusmods.com/morrowind/mods/53487"],
      ["Caldera Legion Barracks", "https://www.nexusmods.com/morrowind/mods/55518"]
    ]},
    { category: "Dagon Fel", items: [
      ["Dagon Fel Redone", "https://www.nexusmods.com/morrowind/mods/52375"],
      ["Dagon Fel Lighthouse", "https://www.nexusmods.com/morrowind/mods/52291"],
      ["More Detailed Places - Dagon Fel", "https://www.nexusmods.com/morrowind/mods/30047"]
    ]},
    { category: "Ebonheart", items: [
      ["Banners of a Memorable Ebonheart", "https://www.nexusmods.com/morrowind/mods/53477"],
      ["The Ebonheart Lighthouse", "https://www.nexusmods.com/morrowind/mods/53417"],
      ["Ebonheart Western Docks", "https://www.nexusmods.com/morrowind/mods/47607"],
      ["More Detailed Places - Ebonheart", "https://www.nexusmods.com/morrowind/mods/29542"]
    ]},
    { category: "Erabenimsun Camp", items: [
      ["Finding the Erabenimsun Ashlander Camp", "https://www.nexusmods.com/morrowind/mods/49227"]
    ]},
    { category: "Firewatch", items: [
      ["Firewatch Markets Restored", "https://www.nexusmods.com/morrowind/mods/56550"]
    ]},
    { category: "Fort Buckmoth", items: [
      ["More Detailed Places - Fort Buckmoth", "https://www.nexusmods.com/morrowind/mods/30954"]
    ]},
    { category: "Gnaar Mok", items: [
      ["New Gnaar Mok", "https://www.nexusmods.com/morrowind/mods/22029"]
    ]},
    { category: "Gnisis", items: [
      ["Lightweight Concept Art Gnisis", "https://www.nexusmods.com/morrowind/mods/48659"]
    ]},
    { category: "Hla Oad", items: [
      ["Hla Oad", "https://www.nexusmods.com/morrowind/mods/49035"]
    ]},
    { category: "Khuul", items: [
      ["URH - Khuul", "https://www.nexusmods.com/morrowind/mods/51761"],
      ["The cool Khuul Lighthouse", "https://www.nexusmods.com/morrowind/mods/53047"],
      ["Khuul to Ashlands Shortcut", "https://www.nexusmods.com/morrowind/mods/54412"],
      ["More Detailed Places - Khuul", "https://www.nexusmods.com/morrowind/mods/29965"]
    ]},
    { category: "Maar Gan", items: [
      ["Maar Gan - Town of Pilgrimage", "https://www.nexusmods.com/morrowind/mods/53919"],
      ["Maar Gan Walls - The Bulwark of St. Roris", "https://www.nexusmods.com/morrowind/mods/55252"]
    ]},
    { category: "Molag Mar", items: [
      ["Dark Molag Mar", "https://www.nexusmods.com/morrowind/mods/32101"],
      ["Molag Mar", "https://www.nexusmods.com/morrowind/mods/49005"],
      ["Molag Mar Outskirts - Bonesaints Temple", "https://www.nexusmods.com/morrowind/mods/59215"]
    ]},
    { category: "Narsis", items: [
      ["Orange Narsis - Shipal-Shin wall retexture", "https://www.nexusmods.com/morrowind/mods/57199"]
    ]},
    { category: "Old Ebonheart", items: [
      ["The Tea Shop in Old Ebonheart", "https://www.nexusmods.com/morrowind/mods/54507"],
      ["Actual Old Ebonheart Stables (Tamriel Rebuilt)", "https://www.nexusmods.com/morrowind/mods/54579"]
    ]},
    { category: "Pelagiad", items: [
      ["The Quiet Imperial Pelagiad", "https://www.nexusmods.com/morrowind/mods/49378"],
      ["Arkayn Rites", "https://www.nexusmods.com/morrowind/mods/59170"],
      ["A New Windmill for Pelagiad", "https://www.nexusmods.com/morrowind/mods/50316"],
      ["Provincial Bath Shoppe - Of Perfumes and Parvenues", "https://www.nexusmods.com/morrowind/mods/55012"]
    ]},
    { category: "Raven Rock", items: [
      ["Raven Rock Enhanced", "https://www.nexusmods.com/morrowind/mods/55970"]
    ]},
    { category: "Sadrith Mora", items: [
      ["Sadrith Mora Expanded", "https://www.nexusmods.com/morrowind/mods/44113"],
      ["OAAB Market", "https://www.nexusmods.com/morrowind/mods/51687"],
      ["The Merchants of Sadrith Mora", "https://www.nexusmods.com/morrowind/mods/48654"],
      ["Telvanni Lighthouse in Sadrith Mora", "https://www.nexusmods.com/morrowind/mods/49461"],
      ["Of Melodies and Moonlight - A Sadrith Mora Artist", "https://www.nexusmods.com/morrowind/mods/53307"],
      ["Dirtier Cozier Muriel's Cornerclub", "https://www.nexusmods.com/morrowind/mods/49653"]
    ]},
    { category: "Seyda Neen", items: [
      ["OAAB Seyda Neen - Damp Little Squat", "https://www.nexusmods.com/morrowind/mods/53765"],
      ["Shroomda Neen - Seyda Neen lightweight overhaul", "https://www.nexusmods.com/morrowind/mods/56262"]
    ]},
    { category: "Suran", items: [
      ["White Suran 2 - MD Edition", "https://www.nexusmods.com/morrowind/mods/44153"],
      ["Suran - The Pearl of the Ascadian Isles", "https://www.nexusmods.com/morrowind/mods/48675"],
      ["White Suran - White Temple and Roadmarkers Addon", "https://www.nexusmods.com/morrowind/mods/48679"],
      ["A Flowery Bench in Suran", "https://www.nexusmods.com/morrowind/mods/53660"],
      ["Hanging Gardens of Suran", "https://www.nexusmods.com/morrowind/mods/53316"],
      ["Botanical Haven - Suran Apothecary Redux", "https://www.nexusmods.com/morrowind/mods/53332"]
    ]},
    { category: "Tel Aruhn", items: [
      ["Tel Aruhn Chronicles", "https://www.nexusmods.com/morrowind/mods/49171"]
    ]},
    { category: "Tel Branora", items: [
      ["Tethered Tel Branora", "https://www.nexusmods.com/morrowind/mods/53314"],
      ["Tel Branora Expansion", "https://www.nexusmods.com/morrowind/mods/55279"]
    ]},
    { category: "Tel Fyr", items: [
      ["Corprusarium - Sorrow Heart of Tel Fyr", "https://www.nexusmods.com/morrowind/mods/53280"],
      ["Tel Fyr - A Village in Mourning - PHC", "https://www.nexusmods.com/morrowind/mods/43988"]
    ]},
    { category: "Tel Ouada", items: [
      ["Tel Ouada - The Tower on the River", "https://www.nexusmods.com/morrowind/mods/60241"]
    ]},
    { category: "Tel Mora", items: [
      ["OAAB Tel Mora", "https://www.nexusmods.com/morrowind/mods/46177"]
    ]},
    { category: "Urshilaku Camp", items: [
      ["Urshilaku Outskirts - Glass and Shalk", "https://www.nexusmods.com/morrowind/mods/60815"]
    ]},
    { category: "Thirsk", items: [
      ["A New Thirsk Expanded", "https://www.nexusmods.com/morrowind/mods/60144"]
    ]},
    { category: "Vivec", items: [
      ["Dramatic Vivec", "https://www.nexusmods.com/morrowind/mods/43385"],
      ["Witness Structure - The Seawall of Vivec", "https://www.nexusmods.com/morrowind/mods/53544"],
      ["The Waters of His Glory", "https://www.nexusmods.com/morrowind/mods/56621"],
      ["Concept Art Palace (Vivec City)", "https://www.nexusmods.com/morrowind/mods/48136"],
      ["Passage of Prayers - High Fane Corridor Overhaul", "https://www.nexusmods.com/morrowind/mods/46786"],
      ["Baar Dau", "https://www.nexusmods.com/morrowind/mods/49456"],
      ["Skywind Concept Art Arena", "https://www.nexusmods.com/morrowind/mods/53907"],
      ["Vivec Lighthouse", "https://www.nexusmods.com/morrowind/mods/52019"],
      ["Little Landscapes - Path to Vivec Lighthouse", "https://www.nexusmods.com/morrowind/mods/53352"],
      ["The Striderport in Vivec", "https://www.nexusmods.com/morrowind/mods/49492"],
      ["Concept art Vivec Ports", "https://www.nexusmods.com/morrowind/mods/48611"],
      ["L.U.S.T. (Luxury Upgrade Sexy Transport)", "https://www.nexusmods.com/morrowind/mods/57408"],
      ["Library of Vivec Enhanced", "https://www.nexusmods.com/morrowind/mods/50181"]
    ]},
  ]),

  ...inGroup("Overhauls, Locations, Additions by Region", [
    { category: "Ascadian Isles Region", items: [
      ["Ascadia - Land of Pilgrimage", "https://www.nexusmods.com/morrowind/mods/55707"],
      ["Little Landscapes - Vivec Islands", "https://www.nexusmods.com/morrowind/mods/53276"],
      ["Arano Plantation Windmill", "https://www.nexusmods.com/morrowind/mods/55393"],
      ["Little Landscapes - Path to Balmora", "https://www.nexusmods.com/morrowind/mods/53343"],
      ["Hawia Infrastructure", "https://www.nexusmods.com/morrowind/mods/56510"]
    ]},
    { category: "Ashlands Region", items: [
      ["Bal'laku - The Lonely Towers", "https://www.nexusmods.com/morrowind/mods/51060"],
      ["Crown of Urshilaku", "https://www.nexusmods.com/morrowind/mods/54251"],
      ["Another Markgran Forest", "https://www.nexusmods.com/morrowind/mods/53910"],
      ["Dunirai Town", "https://www.nexusmods.com/morrowind/mods/57587"],
      ["Southern Ashlands Overhaul", "https://www.nexusmods.com/morrowind/mods/55254"],
      ["A River of Fire", "https://www.nexusmods.com/morrowind/mods/54248"],
      ["Little Landscapes - Foyada of Sharp Teeth", "https://www.nexusmods.com/morrowind/mods/53355"],
      ["OAAB The Ashen Divide", "https://www.nexusmods.com/morrowind/mods/49047"],
      ["Little Landscapes - Nix Hound Hunting Grounds", "https://www.nexusmods.com/morrowind/mods/53333"],
      ["Vurt's Ashlands Overhaul", "https://www.nexusmods.com/morrowind/mods/29399"],
      ["Strider Burial", "https://www.nexusmods.com/morrowind/mods/47661"],
      ["Dwemer Legacy Reforged - Bthungthumz and Druscashti", "https://www.nexusmods.com/morrowind/mods/55073"],
      ["Faces of Vel - Ash Mire", "https://www.nexusmods.com/morrowind/mods/44200"],
      
    ]},
    { category: "Azura's Coast Region", items: [
      ["Azura's Coast Redone", "https://www.nexusmods.com/morrowind/mods/53466"],
      ["Concept Art Scamp Overhaul", "https://www.nexusmods.com/morrowind/mods/57514"],
      ["Telvanni Sea Beacons", "https://www.nexusmods.com/morrowind/mods/50957"],
      ["The Slavers Spire", "https://www.nexusmods.com/morrowind/mods/50662"],
      ["RR Mod Series - Holamayan Monastery Replacer", "https://www.nexusmods.com/morrowind/mods/43524"],
      ["Holamayan Island", "https://www.nexusmods.com/morrowind/mods/50996"],
      ["Vassamsi Island", "https://www.nexusmods.com/morrowind/mods/52768"],
      ["The Face of Veloth", "https://www.nexusmods.com/morrowind/mods/56072"],
      ["Mudcrab Imports", "https://www.nexusmods.com/morrowind/mods/49463"],
      ["Duskmoth Ruins", "https://www.nexusmods.com/morrowind/mods/51163"],
      ["Smuggler's Market", "https://www.nexusmods.com/morrowind/mods/51698"]
    ]},
    { category: "Bitter Coast Region", items: [
      ["Hla Odai", "https://www.nexusmods.com/morrowind/mods/51942"],
      ["Fishermans Island", "https://www.nexusmods.com/morrowind/mods/59134"],
      ["Little Landscapes - Bitter Coast Waterway", "https://www.nexusmods.com/morrowind/mods/53262"],
      ["Little Landscapes - Odai River Upper Overhaul", "https://www.nexusmods.com/morrowind/mods/53274"],
      ["Little Landscapes - Path to Pelagiad", "https://www.nexusmods.com/morrowind/mods/53281"],
      ["Little Landscapes - Seyda Neen Swamp Pools", "https://www.nexusmods.com/morrowind/mods/53335"],
      ["Justice for Khartag (J.F.K.)", "https://www.nexusmods.com/morrowind/mods/49832"],
      ["The Curse of The Silent Siren", "https://www.nexusmods.com/morrowind/mods/54667"],
      ["Seamless abandoned shack", "https://www.nexusmods.com/morrowind/mods/49527"],
      ["Weird Science", "https://www.nexusmods.com/morrowind/mods/51416"]
    ]},
    { category: "Grazelands Region", items: [
      ["OAAB Grazelands", "https://www.nexusmods.com/morrowind/mods/49075"],
      ["RR Mod Series - Telvanni Lighthouse Tel Vos", "https://www.nexusmods.com/morrowind/mods/42744"],
      ["The Song of the Grazelands", "https://www.nexusmods.com/morrowind/mods/54652"],
      ["Thickle-Lo Grove", "https://www.nexusmods.com/morrowind/mods/51689"],
    ]},
    { category: "Mainland, Aanthirin Region", items: [
      ["Keelhouse - A quest and house mod for Tamriel Rebuilt", "https://www.nexusmods.com/morrowind/mods/53395"]
    ]},
    { category: "Mainland, Sunad Mora Region", items: [
      ["Daedric Sanctuary Yamuninisharn", "https://www.nexusmods.com/morrowind/mods/59738"]
    ]},
    { category: "Mainland, Sundered Scar Region", items: [
      ["Rocky Sundered Scar - Tamriel Rebuilt", "https://www.nexusmods.com/morrowind/mods/60251"]
    ]},
    { category: "Molag Amur Region", items: [
      ["The Mountain of Fear", "https://www.nexusmods.com/morrowind/mods/52859"],
      ["Molag Amur Mountains", "https://www.nexusmods.com/morrowind/mods/54247"],
      ["Concept Art Molag Amur Region - The Great Scathes", "https://www.nexusmods.com/morrowind/mods/52971"],
      ["OAAB Winged Twilight", "https://www.nexusmods.com/morrowind/mods/51643"],
      ["We will go to mount Assarnibibi", "https://www.nexusmods.com/morrowind/mods/48867"],
      ["Little Landscape - Arkngthand", "https://www.nexusmods.com/morrowind/mods/54761"],
      ["Little Landscape - Foyada of Dead Mer", "https://www.nexusmods.com/morrowind/mods/54788"]
    ]},
    { category: "Red Mountain Region", items: [
      ["The Red Tower - Red Mountain Terrain Overhaul", "https://www.nexusmods.com/morrowind/mods/57476"]
    ]},
    { category: "Sheogorad", items: [
      ["Devilish Spines Of Madness", "https://www.nexusmods.com/morrowind/mods/53423"],
      ["Redaynia Restored", "https://www.nexusmods.com/morrowind/mods/47646"],
      ["Fort Ghostmoth", "https://www.nexusmods.com/morrowind/mods/52300"],
      ["Ancient Foes", "https://www.nexusmods.com/morrowind/mods/44705"],
      ["Sanctus Shrine", "https://www.nexusmods.com/morrowind/mods/47841"],
      ["OAAB Vertical Shipwreck", "https://www.nexusmods.com/morrowind/mods/52268"],
      ["Anna-Sera", "https://www.nexusmods.com/morrowind/mods/51343"]
    ]},
    { category: "Solstheim, Hirstaang Forest Region", items: [
      ["Nordic Moldy Horker", "https://www.nexusmods.com/morrowind/mods/59590"]
    ]},
    { category: "Solstheim, Isinifier Plains Region", items: [
      ["The Patchwork Airship - Fleshing out a vanilla quest", "https://www.nexusmods.com/morrowind/mods/53133"]
    ]},
    { category: "West Gash Region", items: [
      ["The Stonewood pass reworked", "https://www.nexusmods.com/morrowind/mods/49464"],
      ["The Haunted Tavern of the West Gash", "https://www.nexusmods.com/morrowind/mods/22286"],
      ["Ald Gash - a Redoran Lighthouse", "https://www.nexusmods.com/morrowind/mods/52292"],
      ["Salothan Council", "https://www.nexusmods.com/morrowind/mods/53928"],
      ["Salothran Beacon", "https://www.nexusmods.com/morrowind/mods/52253"],
      ["Bal Amayn - A Player Museum Stronghold", "https://www.nexusmods.com/morrowind/mods/56158"],
      ["Dwemer Legacy Reforged - Arkngthunch-Sturdumz", "https://www.nexusmods.com/morrowind/mods/54807"],
      ["Immersive Drulene Falen's Hut", "https://www.nexusmods.com/morrowind/mods/49623"]
    ]},
    { category: "Multiple Regions", items: [
      ["Daedric Shrine Overhaul FULL", "https://www.nexusmods.com/morrowind/mods/54679"],
      ["Shipyards of Vvardenfell (Sadrith Mora - Seyda Neen - Gnaar Mok)", "https://www.nexusmods.com/morrowind/mods/51928"],
      ["OAAB Shipwrecks", "https://www.nexusmods.com/morrowind/mods/51364"],
      ["The Beacons of Mamaea", "https://www.nexusmods.com/morrowind/mods/53875"],
      ["Banners of the Imperial Forts", "https://www.nexusmods.com/morrowind/mods/53499"],
      ["Light the Path", "https://www.nexusmods.com/morrowind/mods/54614"],
      ["Blue Kanet Organic Integration", "https://www.nexusmods.com/morrowind/mods/54081"],
      ["OAAB Dwemer Pavements", "https://www.nexusmods.com/morrowind/mods/50237"],
      ["Shroomdoliers and a Fishrooman", "https://www.nexusmods.com/morrowind/mods/54330"],
      ["OAAB Brother Junipers Twin Lamps", "https://www.nexusmods.com/morrowind/mods/51424"],
      ["The Northern Strongholds", "https://www.nexusmods.com/morrowind/mods/53171"],
      ["Minor Redoran Concept Art Inspired City Enhancement", "https://www.nexusmods.com/morrowind/mods/49495"],
      ["The Ashlanders", "https://www.nexusmods.com/morrowind/mods/49221"],
      ["More believable bandit camps - an addon for Ashfall", "https://www.nexusmods.com/morrowind/mods/50066"],
      ["Dockside Clutter", "https://www.nexusmods.com/morrowind/mods/43055"],
      ["Beautiful Cities of Morrowind", "https://www.nexusmods.com/morrowind/mods/49231", "Select additions only"]
    ]},
  ]),

  { category: "Quests and Adventures", items: [
    ["The Garden of Dreams", "https://www.nexusmods.com/morrowind/mods/57831"],
    ["Secrets of the Crystal City", "https://www.nexusmods.com/morrowind/mods/51932"],
    ["Greymarch Dawn - Whispers of Jyggalag", "https://www.nexusmods.com/morrowind/mods/53679"],
    ["Lord of Rebirth", "https://www.nexusmods.com/morrowind/mods/53680"],
    ["Investigations at Tel Eurus", "https://www.nexusmods.com/morrowind/mods/51938"],
    ["Portal to Catalepsy", "https://www.nexusmods.com/morrowind/mods/60504"],
    ["Darkness Over Dunbal", "https://www.nexusmods.com/morrowind/mods/57830"],
    ["The Popular Plague", "https://www.nexusmods.com/morrowind/mods/54730"],
    ["The Manifold Spires", "https://www.nexusmods.com/morrowind/mods/46128"],
    ["Under Masser's Gaze", "https://www.nexusmods.com/morrowind/mods/55445"],
    ["The Search for the White Wave", "https://www.nexusmods.com/morrowind/mods/52301"],
    ["No one expects the Alessian Inquisition", "https://www.nexusmods.com/morrowind/mods/59163"],
    ["Legacy of the Blades", "https://www.nexusmods.com/morrowind/mods/57935"],
    ["The Last of the Ansei (Hammerfell Ansei Warrior Armour)", "https://www.nexusmods.com/morrowind/mods/53822"],
    ["The Plague Doctor", "https://www.nexusmods.com/morrowind/mods/52885"],
    ["Red Wisdom", "https://www.nexusmods.com/morrowind/mods/54525"]
  ]},

  { category: "Dungeons", items: [
    ["Dubdilla Remade", "https://www.nexusmods.com/morrowind/mods/59953"],
    ["Forge of Hilbongard Reignited", "https://www.nexusmods.com/morrowind/mods/57968"],
    ["The Vestiges of Tukushapal", "https://www.nexusmods.com/morrowind/mods/56829"],
    ["The Wake of Hanin - Ibar-Dad Overhaul", "https://www.nexusmods.com/morrowind/mods/56206"],
    ["Drethos Ancestral Tomb", "https://www.nexusmods.com/morrowind/mods/53481"],
    ["New Ilunibi", "https://www.nexusmods.com/morrowind/mods/50393"],
    ["The Fiend of Ald Andalor", "https://www.nexusmods.com/morrowind/mods/57828"],
    ["Kumarahaz - The Bandit Lair", "https://www.nexusmods.com/morrowind/mods/56192"],
    ["Tales from the Ashlands - The Great Hive Baan Binif", "https://www.nexusmods.com/morrowind/mods/51419"],
    ["Daedric Shrine Overhaul Vaermina", "https://www.nexusmods.com/morrowind/mods/53242"],
    ["OAAB Hawia Egg Mine", "https://www.nexusmods.com/morrowind/mods/51846"],
    ["Unholy Trinity - Dagoth Ur - Vemynal - Odrosal Remade", "https://www.nexusmods.com/morrowind/mods/55564"],
    ["Baal Duun - Cursed Isle of the Four Corners", "https://www.nexusmods.com/morrowind/mods/54780"]
  ]},

  { category: "Player Homes", items: [
    ["Iceholme Retreat", "https://www.nexusmods.com/morrowind/mods/55221"],
    ["Indoril Mansion", "https://www.nexusmods.com/morrowind/mods/53022"],
    ["Telvanni Rootmaster's Boat", "https://www.nexusmods.com/morrowind/mods/59934"],
    ["Arnchenzel - Dwemer Underwater House", "https://www.nexusmods.com/morrowind/mods/52838"]
  ]},

  { category: "Immersion", items: [
    ["Improved Lights for All Shaders", "https://www.nexusmods.com/morrowind/mods/51463"],
    ["Smoking Yurts", "https://www.nexusmods.com/morrowind/mods/52281"],
    ["Furled Sails for Ships", "https://www.nexusmods.com/morrowind/mods/57521"],
    ["Immersive Travel - MWSE", "https://www.nexusmods.com/morrowind/mods/54063", "Asset use"],
    ["Let There Be Darkness - Lua Lighting Overhaul", "https://www.nexusmods.com/morrowind/mods/47912"],
    ["Dwemer Lightning Rods", "https://www.nexusmods.com/morrowind/mods/50236"],
    ["OAAB Scroll Qualities", "https://www.nexusmods.com/morrowind/mods/49045"],
    ["Weapon Sheathing", "https://www.nexusmods.com/morrowind/mods/46069"],
    ["Glowbugs", "https://www.nexusmods.com/morrowind/mods/50538"],
    ["Immersive Grotto Entrances", "https://www.nexusmods.com/morrowind/mods/54014"]
  ]},

  { category: "Bonus: Adventures & Dungeons", items: [
    ["The Carmine Prediction", "https://www.youtube.com/watch?v=Q_PQ2sk5y4w"],
    ["Firemoth Reclaimed", "https://www.nexusmods.com/morrowind/mods/51939"],
    ["Caldera Priory and the Depths of Blood and Bone", "https://www.nexusmods.com/morrowind/mods/52898"]
  ]},

  { category: "Bonus: World", items: [
    ["Tamriel Rebuilt Preview - Almalexia", "https://www.tamriel-rebuilt.org/about/frequently-asked-questions/almalexia"],
    ["Tamriel Rebuild Preview - Blacklight", "https://wiki.project-tamriel.com/wiki/Blacklight"],
    ["Pelagiad Expanded WIP", "https://www.nexusmods.com/morrowind/mods/26905"],
    ["Equimanthrone - The Daedric Tower", "https://web.archive.org/web/20221018213639/https://mw.modhistory.com/download-44-13568"],
    ["Epic Sadrith Mora", "https://www.nexusmods.com/morrowind/mods/43057"],
    ["Epic Balmora", "https://www.nexusmods.com/morrowind/mods/43014"],
    ["Landscape Overhaul for The White Wolf of Lokken Mountain", "https://www.nexusmods.com/morrowind/mods/48862"],
    ["Xen-Arien's Manor", "https://web.archive.org/web/20161103132913/http://mw.modhistory.com/download-44-3601"],
    ["Emba-5", "https://www.fullrest.ru/forum/topic/8735-jemba-5-myortvyj-gorod-morrovinda/"]
  ]},

  { category: "Modders Resources", items: [
    ["OAAB_Data", "https://www.nexusmods.com/morrowind/mods/49042"],
    ["Tamriel_Data", "https://www.nexusmods.com/morrowind/mods/44537"],
    ["Dr_Data", "https://www.nexusmods.com/morrowind/mods/51776?tab=posts"],
    ["SOV_Data", "https://www.nexusmods.com/morrowind/mods/55322"],
    ["The Art of Morrowind - High Quality", "https://www.nexusmods.com/morrowind/mods/55590"]
  ]},

  { category: "Patches", items: [
    ["Morrowind Optimization Patch", "https://www.nexusmods.com/morrowind/mods/45384"],
    ["Katya's Patches and mod recommendations", "https://www.nexusmods.com/morrowind/mods/56060"]
  ]},

  { category: "Models and Textures", items: [
    ["The Doors of Oblivion", "https://www.nexusmods.com/morrowind/mods/44398"],
    ["Ashfall - A Camping Survival and Needs Mod", "https://www.nexusmods.com/morrowind/mods/49057"],
    ["Articus Hlaalu 2K Retexture", "https://www.nexusmods.com/morrowind/mods/55917"],
    ["Articus Mournhold 2K Retexture", "https://www.nexusmods.com/morrowind/mods/46011"],
    ["Articus Telvanni 2K Retexture", "https://www.nexusmods.com/morrowind/mods/56016"],
    ["Articus Caverns 2K Retexture", "https://www.nexusmods.com/morrowind/mods/55921"],
    ["Articus Redoran 2K Retexture", "https://www.nexusmods.com/morrowind/mods/55941"],
    ["Imperial Intervention", "https://www.nexusmods.com/morrowind/mods/55740"],
    ["Articus 6th House Dagoth - HD Nightmare Retexture 2K", "https://www.nexusmods.com/morrowind/mods/48319"],
    ["Articus Stronghold 2K Retexture", "https://www.nexusmods.com/morrowind/mods/55901"],
    ["Articus Old Mournhold and Sewers Retexture 2K", "https://www.nexusmods.com/morrowind/mods/45769"],
    ["Tribunal Traditions", "https://www.nexusmods.com/morrowind/mods/56104"],
    ["Daedric Intervention", "https://www.nexusmods.com/morrowind/mods/46044"],
    ["Full Dwemer Retexture", "https://www.nexusmods.com/morrowind/mods/44264"],
    ["Necrom - Arkitektora of Morrowind", "https://www.nexusmods.com/morrowind/mods/46289"],
    ["Vanilla Land", "https://www.nexusmods.com/morrowind/mods/45953"],
    ["Glow in the Dahrk", "https://www.nexusmods.com/morrowind/mods/45886"],
    ["Glowing Bitter Coast (Reupload)", "https://www.nexusmods.com/morrowind/mods/47946"],
    ["Better Waterfalls", "https://www.nexusmods.com/morrowind/mods/45424"],
    ["The Lunar Lorkhan - 3d rendered Moons replacer", "https://www.nexusmods.com/morrowind/mods/53256"],
    ["Dunmer Lanterns Replacer", "https://www.nexusmods.com/morrowind/mods/43219"],
    ["Ket's Paper Lanterns Retexture", "https://www.nexusmods.com/morrowind/mods/45123"],
    ["Arkitektora White Suran", "https://www.nexusmods.com/morrowind/mods/45101"],
    ["Bitter Coast Redux II - Trees and Flora", "https://www.nexusmods.com/morrowind/mods/45762"],
    ["Vurt's Animated Ascadian Isles Trees", "https://www.nexusmods.com/morrowind/mods/56334"],
    ["Vurt's Animated Grazeland Trees", "https://www.nexusmods.com/morrowind/mods/57369"],
    ["Vurt's Animated Solstheim Trees", "https://www.nexusmods.com/morrowind/mods/56442"],
    ["Vurt's Mournhold Trees II", "https://www.nexusmods.com/morrowind/mods/35400"],
    ["Retexture - Vurt's Mournhold Trees II", "https://www.nexusmods.com/morrowind/mods/58608"],
    ["Arukinns Better Banner Signs and Signposts", "https://www.nexusmods.com/morrowind/mods/41658"],
    ["Guar Skin Banners for OpenMW and Vanilla Morrowind", "https://www.nexusmods.com/morrowind/mods/44355"],
    ["Unique Banners and Signs Replacer", "https://www.nexusmods.com/morrowind/mods/57577"],
    ["Unique Tavern Signs for Tamriel Rebuilt", "https://www.nexusmods.com/morrowind/mods/46794"],
    ["Signposts Replacer for Tamriel Rebuilt and Vvardenfell", "https://www.nexusmods.com/morrowind/mods/55496"],
    ["Signposts Replacer for Skyrim Home of the Nords", "https://www.nexusmods.com/morrowind/mods/55656"],
    ["Signposts Replacer for Project Cyrodiil Abecean Shores", "https://www.nexusmods.com/morrowind/mods/55648"],
    ["Welcome Road Marker Retexture - Aestetika of Vvardenfell", "https://www.nexusmods.com/morrowind/mods/52791"],
    ["Logs on Fire - Tamriel Rebuilt", "https://www.nexusmods.com/morrowind/mods/56516"],
    ["Logs on Fire - Cyrodiil", "https://www.nexusmods.com/morrowind/mods/55647"],
    ["Logs on Fire - Skyrim", "https://www.nexusmods.com/morrowind/mods/55665"],
    ["I Lava Good Mesh Replacer", "https://www.nexusmods.com/morrowind/mods/49605"],
    ["Hanging Vines Replacer", "https://www.nexusmods.com/morrowind/mods/45517"],
    ["Thickle-Lo - The Succulent Hackle-Lo Mod", "https://www.nexusmods.com/morrowind/mods/47502"],
    ["Succulent Scathecraw", "https://www.nexusmods.com/morrowind/mods/52096"],
    ["3D Vines Vanilla Mushroom Trees", "https://www.nexusmods.com/morrowind/mods/48954"],
    ["Vanilla-friendly West Gash Tree Replacer", "https://www.nexusmods.com/morrowind/mods/44173"],
    ["Ket's Potions and Beverages Retexture", "https://www.nexusmods.com/morrowind/mods/44781"],
    ["Melchior's Magnificent Manuscripts", "https://www.nexusmods.com/morrowind/mods/45626"],
    ["Arukinns Better Books and Scrolls", "https://www.nexusmods.com/morrowind/mods/43100"],
    ["Kitchenware Redone", "https://www.nexusmods.com/morrowind/mods/58406"],
    ["Improved Kwama Eggs and Egg Sacs", "https://www.nexusmods.com/morrowind/mods/43555"],
    ["Dragon Statue Re-Revisted (De-Goofified Edition)", "https://www.nexusmods.com/morrowind/mods/52061"],
    ["Better Rope Bridges", "https://www.nexusmods.com/morrowind/mods/52117"],
    ["Improved Dunmer Ashpits", "https://www.nexusmods.com/morrowind/mods/52438"],
    ["RR Mod Series - Better Ships and Boats", "https://www.nexusmods.com/morrowind/mods/44001"],
    ["Sail Cloth Retexture SCR", "https://www.nexusmods.com/morrowind/mods/19942"],
    ["Improved Telvanni Council House in Sadrith Mora", "https://www.nexusmods.com/morrowind/mods/52270"],
    ["Azura Statue Replacer", "https://www.nexusmods.com/morrowind/mods/52474"],
    ["Detailed Tapestries", "https://www.nexusmods.com/morrowind/mods/22551"],
    ["Detailed Rugs v2", "https://www.nexusmods.com/morrowind/mods/23986"],
    ["HD Clutter", "https://www.nexusmods.com/morrowind/mods/45972"],
    ["HD Imperial and Royal Flags and Banners", "https://www.nexusmods.com/morrowind/mods/48853"],
    ["Long Live The Glassware - Retexture", "https://www.nexusmods.com/morrowind/mods/44016"],
    ["Long Live The Limeware - Retexture", "https://www.nexusmods.com/morrowind/mods/44045"],
    ["Long Live The Plates - Retexture", "https://www.nexusmods.com/morrowind/mods/43935"],
    ["Realistic Spider Webs", "https://www.nexusmods.com/morrowind/mods/57668"],
    ["Reworked Dunmer Saint Banners", "https://www.nexusmods.com/morrowind/mods/56184"],
    ["Reworked Temple Banners", "https://www.nexusmods.com/morrowind/mods/56209"],
    ["Reworked Tribunal Tapestries", "https://www.nexusmods.com/morrowind/mods/56208"],
    ["Sharper Normal Maps for Greymarch Dawn - Whispers of Jyggalag", "https://www.nexusmods.com/morrowind/mods/53697"],
    ["Vanilla friendly creatures retexture", "https://www.nexusmods.com/morrowind/mods/55093"],
    ["HiRez Creatures - Netch", "https://www.nexusmods.com/morrowind/mods/46421"],
    ["Ashlanders textures", "https://www.nexusmods.com/morrowind/mods/45162"],
    ["Ashlander Banners Retexture - Aestetika of Vvardenfell - AoVv Banners Preview", "https://www.nexusmods.com/morrowind/mods/52732"],
    ["Silt Strider", "https://www.nexusmods.com/morrowind/mods/48664"],
    ["Galaxy Night Sky .iv", "https://www.nexusmods.com/morrowind/mods/45024"],
    ["Oriental Mesh Improvements", "https://www.nexusmods.com/morrowind/mods/29906"],
    ["Fix and Loading in Vvardenfell - Malbogatra Overhauls Meshes Fixes", "https://www.nexusmods.com/morrowind/mods/60816"],
    ["Correct Diverse Ore Variants - Variation Framework Mod - Tyddy's Edition", "https://www.nexusmods.com/morrowind/mods/60799"]
  ]},
  { category: "Models and Textures", subhead: "Only select textures used", items: [
    ["Morroblivion", "https://morroblivion.com/forums/morroblivion/mods/753", "Signs"],
    ["Elodie's Mystic Minimods", "https://www.nexusmods.com/morrowind/mods/47266", "Dirty Muriel's Cornerclub sign"],
    ["Tamriel Data Texture Upscale", "https://www.nexusmods.com/morrowind/mods/54947"]
  ]},

  { category: "Armour", items: [
    ["armor remodeling pack vanilla style", "https://www.nexusmods.com/morrowind/mods/48757?tab=description"]
  ]},

  { category: "Groundcover", items: [
    ["Remiros' Groundcover", "https://www.nexusmods.com/morrowind/mods/46733"],
    ["Project Cyrodiil Grass", "https://www.nexusmods.com/morrowind/mods/55612"],
    ["Skyrim Home Of The Nords Grass", "https://www.nexusmods.com/morrowind/mods/60053"]
  ]},

  { category: "Body, Face and Hair", items: [
    ["Westly's Faces Refurbished", "https://www.nexusmods.com/morrowind/mods/51214"]
  ]},

  { category: "User Interface", items: [
    ["TrueType fonts for OpenMW", "https://www.nexusmods.com/morrowind/mods/46854"]
  ]},

  { category: "Audio", items: [
    ["Impact Sounds", "https://www.nexusmods.com/morrowind/mods/52747"],
    ["AURA - A Sound Overhaul Mod", "https://www.nexusmods.com/morrowind/mods/48255"],
    ["Character Sound Overhaul", "https://www.nexusmods.com/morrowind/mods/49654"],
    ["Bardcraft", "https://www.nexusmods.com/morrowind/mods/56814"]
  ]},

  { category: "Tools", items: [
    ["Export Sphere", "https://morrowind-modding.github.io/modding-tools/3d-modeling-tools/export-sphere"],
    ["io_scene_mw", "https://github.com/Greatness7/io_scene_mw"]
  ]},

  { category: "Utilities", items: [
    ["MGE XE UF", "https://www.nexusmods.com/morrowind/mods/57200"]
  ]},

  { category: "Heightmaps", items: [
    ["Files for 3D Tamriel (Lady Nerevar)", "https://www.patreon.com/posts/files-for-3d-141012648"]
  ]},

  { category: "Music", items: [
    ["A Fool's Errand", "https://retconindustries.bandcamp.com/album/a-fools-errand", "by Dahliad"]
  ]},

  { category: "Fab Content and Plugins", items: [
    ["Fluid Flux", "https://www.fab.com/listings/196c70cd-1283-4249-bf6b-c3019d1cbe11"],
    ["Ultra Dynamic Sky", "https://www.fab.com/listings/84fda27a-c79f-49c9-8458-82401fb37cfb"],
    ["Screen Space Fog Scattering", "https://www.fab.com/listings/a670ac7b-392f-4ce0-ab5f-87a441d5ebb7"],
    ["Ultra Volumetrics", "https://www.fab.com/listings/edddcd05-08c2-4f26-93dd-f1d100dd61fc"],
    ["Easy Atmos", "https://www.fab.com/listings/a7333445-ba38-4a78-9eab-f51c14c9161a"],
    ["ia scatter", "https://www.fab.com/listings/e91bda05-a2b7-417a-a36f-1c6328db03bb?lang=en"],
    ["MultiTool - Quick batch operations on assets", "https://www.fab.com/listings/c6db6437-f436-440f-b787-475bde9eff00"],
    ["Ultimate Search & Selection Tool", "https://www.fab.com/listings/ed1f732c-ed5d-47f0-8bfc-477bbcad0f46"],
    ["ArchVis Tools", "https://www.fab.com/listings/4da85704-a87b-4395-a947-9d9333ca4e9d"],
    ["Nice Settings Menu V2", "https://www.fab.com/listings/4ef6bbf3-560e-419f-8693-70cad4a43fd5"],
    ["Advanced Flock System - Multithreaded Fish AI and Reactive School Behavior", "https://www.fab.com/listings/70626312-656b-4037-8e69-4cba921d04d4"],
    ["Cloud Forge Complete - VDB Clouds 1.4.3", "https://www.fab.com/listings/944f23a3-d94e-4212-a0f2-454114c6d0f3"],
    ["Volumetric Space Nebula Procedural Generator", "https://www.fab.com/listings/c94e0b17-cf04-470e-ba93-5d2319a1c0d9"],
    ["[FREE Project] VDB Nebula for Unreal Engine 5.3+", "https://www.fab.com/listings/668b1f95-9db2-4a7b-b2d2-46a626890fcf"],
    ["Perfect Fire VFX", "https://www.fab.com/listings/d2136c01-8d35-403f-a637-146e8173bdb3"],
    ["Candle VFX", "https://www.fab.com/listings/98e82577-7a94-4a30-b5b4-b5a2d6073061"],
    ["Niagara Mega VFX Pack vol. 1", "https://www.fab.com/listings/3d5c8cec-592b-4ab2-876d-47fe566284ee"],
    ["Fireworks With Sounds", "https://www.fab.com/listings/f16d9ce4-5f9b-4f60-9999-3b16b667d777"],
    ["Smoke Falling Niagara Fluids", "https://www.fab.com/listings/77f84ad2-0b8e-4e4e-8837-faffcad66f2d"],
    ["Niagara Realistic Starter VFX Pack 3", "https://www.fab.com/listings/fa026ea9-3f77-4e7a-95c6-603829478c43"],
    ["WildLife Starter VFX Pack", "https://www.fab.com/listings/2b42a8ef-df03-4ede-9dab-bdecab620a61"],
    ["Water Starter VFX Pack", "https://www.fab.com/listings/46d257ab-a51f-4ffe-b268-21339973b512"],
    ["Icicles Pack & Ice Shaders", "https://www.fab.com/listings/ff21c895-a517-4960-98c3-284a7f0c4cff"],
    ["Water Fountain", "https://www.fab.com/listings/ca1ca322-d262-4473-ada4-cc7f18dd4a74"]
  ]},

  ...inGroup("Rust", [
    { category: "Greatness7", items: [
      ["tes3", "https://github.com/Greatness7/tes3"],
      ["tes3conv", "https://github.com/Greatness7/tes3conv"],
      ["merge_to_master", "https://github.com/Greatness7/merge_to_master"],
      ["MGE XE", "https://github.com/Greatness7/MGE-XE", "Distant land reading and generation"]
    ]},
    { category: "Crates", items: [
      ["egui / eframe", "https://github.com/emilk/egui", "User interface"],
      ["egui-wgpu", "https://github.com/emilk/egui/tree/main/crates/egui-wgpu", "Rendering the interface with wgpu"],
      ["egui_extras", "https://github.com/emilk/egui/tree/main/crates/egui_extras", "SVG icons and tables"],
      ["egui_kittest", "https://github.com/emilk/egui/tree/main/crates/egui_kittest", "Headless UI testing and layout checks"],
      ["wgpu", "https://github.com/gfx-rs/wgpu", "GPU rendering"],
      ["ash", "https://github.com/ash-rs/ash", "Vulkan through NVIDIA Streamline (DLSS)"],
      ["naga", "https://github.com/gfx-rs/wgpu/tree/trunk/naga", "Shader compilation"],
      ["winit", "https://github.com/rust-windowing/winit", "Windowing"],
      ["raw-window-handle", "https://github.com/rust-windowing/raw-window-handle", "Native window handles"],
      ["log", "https://github.com/rust-lang/log", "GPU diagnostics"],
      ["webbrowser", "https://github.com/amodm/webbrowser-rs", "Opening links in the browser"],
      ["Rapier", "https://rapier.rs/", "3D physics with rapier3d"],
      ["parry", "https://github.com/dimforge/parry", "Collision detection"],
      ["glam", "https://github.com/bitshifter/glam-rs", "Maths"],
      ["nalgebra", "https://nalgebra.rs/", "Maths"],
      ["gltf", "https://github.com/gltf-rs/gltf", "Model import (glTF)"],
      ["earcut", "https://github.com/georust/earcut", "Polygon triangulation (IFC import)"],
      ["meshopt", "https://github.com/gwihlidal/meshopt-rs", "Simplified distant cells (meshoptimizer)"],
      ["rayon", "https://github.com/rayon-rs/rayon", "Multithreading"],
      ["bevy_ecs", "https://github.com/bevyengine/bevy/tree/main/crates/bevy_ecs", "Actors and animated objects as entities"],
      ["mimalloc", "https://github.com/purpleprotocol/mimalloc_rust", "Memory allocator (Microsoft's mimalloc)"],
      ["libmimalloc-sys", "https://crates.io/crates/libmimalloc-sys", "Bindings for mimalloc"],
      ["gilrs", "https://gitlab.com/gilrs-project/gilrs", "Game controllers"],
      ["rodio", "https://github.com/RustAudio/rodio", "3D sound"],
      ["midly", "https://github.com/negamartin/midly", "MIDI reading"],
      ["Symphonia", "https://github.com/pdeljanov/Symphonia", "Audio decoding (Upgrade Chart Audio)"],
      ["flacenc", "https://github.com/yotarok/flacenc-rs", "FLAC encoding (Upgrade Chart Audio)"],
      ["realfft", "https://github.com/HEnquist/realfft", "Aligning chart audio with the library's (Upgrade Chart Audio)"],
      ["rubato", "https://github.com/HEnquist/rubato", "Audio resampling (Upgrade Chart Audio)"],
      ["image", "https://github.com/image-rs/image", "PNG, TGA and BMP decoding"],
      ["image_dds", "https://github.com/ScanMountGoat/image_dds", "DDS decoding (BC1-7 and other formats)"],
      ["intel_tex_2", "https://github.com/gwihlidal/intel-tex-rs-2", "BC1 texture compression for generated distant land"],
      ["resvg", "https://github.com/linebender/resvg", "SVG rendering"],
      ["flate2", "https://github.com/rust-lang/flate2-rs", "Compression"],
      ["lz4_flex", "https://github.com/PSeitz/lz4_flex", "Skyrim Special Edition archives (LZ4), disk cache"],
      ["md-5", "https://github.com/RustCrypto/hashes", "Datasmith import (mesh checksums)"],
      ["windows / windows-sys", "https://github.com/microsoft/windows-rs", "Media Foundation (.xwm audio), DXGI memory budget and Windows APIs"],
      ["serde", "https://serde.rs/", "Serialisation"],
      ["serde_json", "https://github.com/serde-rs/json", "Exports, MCP, API data and Cycles scene descriptions"],
      ["toml", "https://github.com/toml-rs/toml", "Settings and Morrowind object catalogues"],
      ["bytemuck", "https://github.com/Lokathor/bytemuck", "GPU buffer data"],
      ["hashbrown", "https://github.com/rust-lang/hashbrown", "Copying meshes into exported NIFs"],
      ["rkyv", "https://github.com/rkyv/rkyv", "Reading MGE XE's atlas records"],
      ["AccessKit", "https://github.com/AccessKit/accesskit", "Accessibility"],
      ["oxipng", "https://github.com/shssoichiro/oxipng", "Gallery thumbnail compression"],
      ["libdeflate-sys", "https://crates.io/crates/libdeflate-sys", "Compression bindings for gallery PNGs"],
      ["webp", "https://github.com/jaredforth/webp", "WebP gallery images (libwebp)"],
      ["rfd", "https://github.com/PolyMeilex/rfd", "Folder pickers"],
      ["nucleo", "https://github.com/helix-editor/nucleo", "Fuzzy search with nucleo-matcher"],
      ["notify", "https://github.com/notify-rs/notify", "Reloading models saved while shown"],
      ["puffin", "https://github.com/EmbarkStudios/puffin", "Profiler"],
      ["puffin_egui", "https://github.com/EmbarkStudios/puffin", "Profiler display"],
      ["smallvec", "https://github.com/servo/rust-smallvec", "Performance comparison in the test suite"],
      ["wgpu-profiler", "https://github.com/Wumpf/wgpu-profiler", "GPU time per render pass"],
      ["pollster", "https://github.com/zesterer/pollster", "Off-thread GPU initialisation, headless rendering and tests"],
      ["bincode", "https://github.com/bincode-org/bincode", "Disk cache entries"],
      ["sevenz-rust2", "https://github.com/hasenbanck/sevenz-rust", "Extracting 7z mod archives and dependencies"],
      ["lzma-rust2", "https://github.com/hasenbanck/lzma-rust2", "LZMA decompression for 7z archives"],
      ["ciborium", "https://github.com/enarx/ciborium", "Disk cache: Morrowind world (CBOR)"],
      ["mlua", "https://github.com/mlua-rs/mlua", "Lua scripts carried by mods"],
      ["RustPython", "https://github.com/RustPython/RustPython", "Construction Set scripting with rustpython-vm, rustpython-stdlib and rustpython-pylib"],
      ["roxmltree", "https://github.com/RazrFalcon/roxmltree", "FOMOD XML installer parsing in Mod Manager"],
      ["libloading", "https://github.com/nagisa/rust_libloading", "Dynamic library loading (USVFS in Mod Manager)"],
      ["url", "https://github.com/servo/rust-url", "Parsing nxm:// and Nexus links in Mod Manager"],
      ["memmap2", "https://github.com/RazrFalcon/memmap2-rs", "Memory-mapped plugin and archive reading in Construction Set"],
      ["png", "https://github.com/image-rs/image-png", "PNG encoding and icon decoding"],
      ["winresource", "https://github.com/mxre/winres", "Windows executable icons and version metadata"],
      ["jiff", "https://github.com/BurntSushi/jiff", "Date and time handling in Construction Set Companion"],
      ["sha2", "https://github.com/RustCrypto/hashes", "SHA-256 hashing in Construction Set Companion"],
      ["fastrand", "https://github.com/smol-rs/fastrand", "Fast random number generation in Construction Set Companion"],
      ["tempfile", "https://github.com/Stebalien/tempfile", "Temporary staging directories in Construction Set Companion"],
      ["arboard", "https://github.com/1Password/arboard", "Cross-window OS clipboard copy-paste in Construction Set"]
    ]},
    { category: "Resources", items: [
      ["Bevy's bevy_solari", "https://github.com/bevyengine/bevy/tree/main/crates/bevy_solari", "Solari path-traced lighting, ported (MIT OR Apache-2.0)"],
      ["Lua 5.4 (PUC-Rio)", "https://www.lua.org/", "The scripting language, built into the app (MIT License)"],
      ["NVIDIA Streamline", "https://github.com/NVIDIA-RTX/Streamline", "DLSS, Ray Reconstruction, Frame Generation and Reflex"],
      ["Bevy's dlss_wgpu", "https://github.com/bevyengine/dlss_wgpu", "How DLSS is recorded into wgpu's own command stream"],
      ["takram three-geospatial clouds", "https://github.com/takram-design-engineering/three-geospatial/tree/main/packages/clouds", "Cloud shader adapted to WGSL and four original textures by Shota Matsuda (MIT)"],
      ["Secrets of the Crystal City", "https://www.nexusmods.com/morrowind/mods/51932", "Guitar model and textures in the local build"],
      ["Freesound community (Pixabay)", "https://pixabay.com/users/freesound_community-46691455/"],
      ["Inter", "https://github.com/rsms/inter", "HUD text"],
      ["Balmora", "https://www.nexusmods.com/morrowind/mods/57343", "Morrowind in-game text"],
      ["Pelagiad", "https://www.nexusmods.com/morrowind/mods/46854", "Morrowind in-game text"],
      ["Map Icons - MWSE by Spammer", "https://www.nexusmods.com/morrowind/mods/53966", "Door map icon rules"],
      ["Games' own map icons (Bethesda Softworks)", "https://bethesda.net/", "Oblivion, Skyrim, Fallout 3, New Vegas and Fallout 4 map icon sets, collected from UESP and Elder Scrolls and Fallout wikis"]
    ]},
    { category: "References", items: [
      ["bevy_tnua", "https://github.com/idanarye/bevy-tnua", "Floating-body idea behind the horse ride, written from its description"],
      ["Khronos PBR Neutral tone mapper", "https://github.com/KhronosGroup/ToneMapping", "Highlight roll-off shoulder, written from its description"],
      ["OpenMW", "https://github.com/openmw/openmw"],
      ["MWSE", "https://github.com/MWSE/MWSE", "Morrowind engine behaviour and data structures"],
      ["xEdit", "https://github.com/TES5Edit/TES5Edit", "Bethesda plugin record layouts"],
      ["NifTools nif.xml", "https://github.com/niftools/nifxml", "NIF format definitions"],
      ["UESP", "https://en.uesp.net/wiki/Morrowind:Daedric_Shrines", "Morrowind shrine names and world references"],
      ["Steam Audio", "https://github.com/ValveSoftware/steam-audio"],
      ["OAAB-Modding.github.io", "https://github.com/OAAB-Modding/OAAB-Modding.github.io", "Morrowind object library and tileset picker"],
      ["symbios-ground", "https://github.com/TheJanusStream/symbios-ground", "Hydraulic and thermal erosion comparison"],
      ["terrain-generator by fabio-t", "https://github.com/fabio-t/terrain-generator", "Terrain generation and river routing comparison"],
      ["fastlem", "https://github.com/TadaTeruki/fastlem", "Landscape evolution reference"],
      ["HighMap", "https://github.com/ottolink-dev/HighMap", "Height field research"],
      ["Hydraulic Erosion by Sebastian Lague", "https://github.com/SebLague/Hydraulic-Erosion", "Droplet erosion reference"],
      ["Epic Games Landscape Materials", "https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-materials-in-unreal-engine", "Layer weights and terrain painting reference"],
      ["Epic Games Landscape Splines", "https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine", "Path grading and falloff reference"],
      ["USGS, landscape of Kauaʻi", "https://www.usgs.gov/news/volcano-watch-you-can-see-history-landscape-kauai", "Island topography reference"],
      ["Nerthus", "https://github.com/danemadsen/nerthus", "Procedural terrain research"],
      ["Red Blob Games, Making maps with noise functions", "https://www.redblobgames.com/maps/terrain-from-noise/", "Height fields and biome variation"],
      ["Red Blob Games, Mapgen4", "https://www.redblobgames.com/maps/mapgen4/", "Coasts, rainfall and drainage reference"],
      ["symbios-tensor", "https://github.com/TheJanusStream/symbios-tensor", "Terrain-aware street layout research"],
      ["Chen et al., Interactive Procedural Street Modeling", "https://www.peterwonka.net/Publications/pdfs/2008.SG.Chen.InteractiveProceduralStreetModeling.pdf", "Street direction and layout research"],
      ["Parish and Müller, Procedural Modeling of Cities", "https://people.eecs.berkeley.edu/~sequin/CS285/PAPERS/Parish_Muller01.pdf", "Road networks and lot subdivision research"],
      ["Cloud Lab by lovisdotio", "https://github.com/lovisdotio/cloud-lab", "Cloud detail and light scattering comparison"],
      ["SunshineClouds2 by Bonkahe", "https://github.com/Bonkahe/SunshineClouds2", "Spacing of cloud samples towards the sun"],
      ["Oz: The Great and Volumetric", "https://fpsunflower.github.io/ckulla/data/oz_volumes.pdf", "Approximation of multiple scattering"],
      ["Quest Guider by Diject", "https://github.com/Diject/quest_guider", "Morrowind quest stage logic"],
      ["Quest Data Builder by Diject", "https://github.com/Diject/Quest_Data_Builder", "Quest and marker data reference"],
      ["Devilish Snow", "https://www.nexusmods.com/morrowind/mods/60380"],
      ["Devilish Ash", "https://www.nexusmods.com/morrowind/mods/60447"],
      ["YARG", "https://github.com/YARC-Official/YARG", "Five-fret gameplay and controller behaviour"],
      ["Guitar Game Chart Formats", "https://github.com/TheNathannator/GuitarGame_ChartFormats", "Chart and MIDI format documentation"],
      ["NVIDIA Kimodo", "https://github.com/nv-tlabs/kimodo", "Motion authoring workflow reference"],
      ["Cascadeur", "https://cascadeur.com/", "Animation cleanup workflow reference"],
      ["spttools", "https://github.com/anahuj/spttools"],
      ["ByroRedux", "https://github.com/matiaszanolli/ByroRedux"],
      ["FaceGenBaseLibrary (Singular Inversions)", "https://github.com/SingularInversions/FaceGenBaseLibrary"],
      ["Mod Organizer 2", "https://github.com/ModOrganizer2/modorganizer", "Drop-in instance/profile compatibility in Mod Manager and modlist discovery"],
      ["USVFS", "https://github.com/ModOrganizer2/usvfs", "Virtual filesystem used by Mod Manager when launching games"],
      ["Model Context Protocol (MCP)", "https://modelcontextprotocol.io/", "Local automation and agent bridge across Vvardenworks, Construction Set and Mod Manager"],
      ["JSON Canvas", "https://jsoncanvas.org/", "Open .canvas file format used by the Design Canvas and Mod Planner"]
    ]},
    { category: "Dependencies (optional downloads, not included)", items: [
      ["Additional Scrap Cars by EdgeUK90", "https://www.nexusmods.com/fallout4/mods/42723", "FPS car model"],
      ["New Vegas Drivables", "https://www.nexusmods.com/newvegas/mods/100007", "FPS car engine, exhaust, tyre, wind, door and suspension sounds"],
      ["Tamriel_Data", "https://www.nexusmods.com/morrowind/mods/44537", "Hoom model and animation"],
      ["Combat Sounds Overhaul", "https://www.nexusmods.com/morrowind/mods/53859", "FPS weapon swings"],
      ["Impact Sounds", "https://www.nexusmods.com/morrowind/mods/52747", "Footsteps, FPS impacts by material and weapon draws"],
      ["MAO Spell Sounds", "https://www.nexusmods.com/morrowind/mods/50486", "FPS spell sounds"],
      ["IHSS - Improved Horse Step Sounds by Crystan", "https://www.nexusmods.com/skyrimspecialedition/mods/848", "Horse hoof steps by ground"],
      ["True Storms Special Edition - Thunder Rain and Weather Redone by fadingsignal", "https://www.nexusmods.com/skyrimspecialedition/mods/2472", "Rain, thunder, wind and dust storm sounds in every game"],
      ["True Storms Wasteland Edition by fadingsignal", "https://www.nexusmods.com/fallout4/mods/4472", "Rain, thunder, wind and dust storm sounds in every game"]
    ]}
  ])
];

const SPECIAL_THANKS = [
  ["Melchior Dahrk", "https://www.nexusmods.com/profile/MelchiorDahrk"],
  ["Greatness7", "https://www.nexusmods.com/profile/Greatness7"],
  ["Katya Karrel", "https://next.nexusmods.com/profile/katyakarrel"],
  ["DreadnaughtVCN", "https://www.nexusmods.com/profile/Dreadnaughtious"],
  ["Seelof", "https://www.nexusmods.com/profile/seelof"],
  ["Markond", "https://www.nexusmods.com/profile/Damius"],
  ["Kalinter", "https://www.nexusmods.com/profile/Kalinter"],
  ["Tiny Plesiosaur", "https://www.nexusmods.com/profile/TinyPlesiosaur"],
  ["GrumblingVomit", "https://www.nexusmods.com/profile/GrumblingVomit"],
  ["Greg Coulthard", "https://www.youtube.com/@gregcoulthard5565"],
  ["Krystian Komisarek (Imaginary Blend)", "https://imaginaryblend.com/"],
  ["Iraisynn Attinom", "https://iraisynn.attinom.net/"],
  ["PS Studios", "https://www.fab.com/sellers/PS%20Studios"],
  ["NiceShadow", "https://www.fab.com/sellers/NiceShadow?lang=en"]
];
