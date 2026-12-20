/* WARSTWA — English: Track 02 — Digital Painting */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;

  c({
    id: "malowanie",
    path: "painting",
    title: "Digital Painting: foundations",
    subtitle: "Value, form and color — the painter's language before you reach for detail.",
    description: "A course for people who want to paint, not just color in. We start with the workspace and habits, through readable values, to the first full study. No copying other people's brushes and no magic presets.",
    level: "Intermediate",
    hours: 5.5,
    palette: ["#ffb37a", "#9a7bff"],
    motif: "brush",
    outcomes: [
      "You set up tablet, brushes and canvas for deliberate work.",
      "You build an image from value, not from contour.",
      "You understand how light describes form.",
      "You use color and temperature in painting.",
      "You paint a full still life study."
    ],
    modules: [
      {
        title: "Workshop",
        lessons: [
          l("p-01", "The digital painter's workshop", 12, 50,
            "Tablet, brush and canvas — three decisions that affect everything you paint later.",
            [
              lead("Digital painting does not start with a brush. It starts with the workshop: pressure, canvas size, brush settings and the habit of working on layers. A bad setup makes every stroke need a correction."),
              h("Tablet and pressure"),
              p("Enable Pressure for Size and Pressure for Opacity in the Brush Settings panel. The pressure curve should be gentle — too aggressive at the end causes “jumps”. If the tablet struggles to detect light pressure, increase the minimum brush size."),
              list(
                "Canvas: at least 3000 px on the longer side, 300 ppi, sRGB.",
                "Base brush: hard, round, with pressure for size and opacity.",
                "Blending brush: soft, low Flow, no pressure for opacity.",
                "Eraser: a separate shortcut, never used as a correction brush."
              ),
              demo("brush"),
              tip("Two brushes are enough", "Most professional illustrations are made with two or three brushes. Instead of collecting hundreds, master one hard and one soft brush. The rest is pressure control."),
              warn("Do not work on a single layer “because it is simpler”. Separate layers for sketch, block-in, light and detail let you revisit decisions without painting over everything."),
              keys(["B", "Brush"], ["E", "Eraser"], ["[ / ]", "Size"], ["Shift + [ / ]", "Hardness"], ["Alt + click", "Sample color"]),
              exercise("Brush test", "Paint a gradient from black to white and a series of strokes at different pressure.", "A smooth gradient without bands", "Strokes from thin to thick", "A saved custom brush")
            ]
          ),
          l("p-02", "Value first — readable form", 14, 50,
            "Before you add color, the image must work in black and white.",
            [
              lead("Value is brightness. If the image does not work in grayscale, color will not save it. Most beginners start with color and contour — painters start with spots of light and shadow."),
              h("Notan and three values"),
              p("Notan is the Japanese concept of light-dark contrast. Limit the image to three values: dark, mid and light. If the scene reads with three, it will read with thirty."),
              steps(
                "Make a 5 × 5 cm thumbnail in three values.",
                "Squint or blur the image — check whether the main masses still read.",
                "Set the darkest and lightest points of the scene, fit the rest between them.",
                "Only now add color, keeping the brightness relationships."
              ),
              tip("Thumb test", "Shrink the image to thumbnail size. If you can still tell what it shows, the composition is strong. If not — the problem is in the masses, not the detail."),
              warn("Do not start by drawing contours. Contour is an illusion; form comes from differences in value. Painting contours leads to “coloring in”."),
              keys(["Ctrl/Cmd + Y", "Grayscale"], ["Ctrl/Cmd + Shift + U", "Desaturate"], ["Ctrl/Cmd + L", "Levels"], ["Tab", "Hide panels"]),
              exercise("Three values", "Paint a simple scene with three values and no contour.", "5 × 5 cm thumbnail", "Only three values", "A readable silhouette when squinting")
            ]
          ),
          l("p-03", "Light and form", 16, 55,
            "How light describes a solid — from terminator to reflected light.",
            [
              lead("Every form — a sphere, a face, a mountain — follows the same laws of light. If you understand them on a sphere, you understand them on everything. It is the most important lesson in painting."),
              h("Anatomy of light on a solid"),
              list(
                "Light — the area directly lit.",
                "Terminator — the border between light and shadow; usually the softest.",
                "Core shadow — the darkest part of the shadow, right behind the terminator.",
                "Reflected light — light bounced from the ground; brightens the shadow from below.",
                "Cast shadow — shadow thrown onto other surfaces.",
                "Highlight — the strongest point, usually a specular reflection."
              ),
              steps(
                "Paint a sphere on a neutral background, starting from the local color.",
                "Set the light direction and mark the terminator.",
                "Strengthen the core shadow, add reflected light on the opposite side.",
                "Add a cast shadow and check that the sphere sits on the ground.",
                "Finally add the highlight — only if the surface is glossy."
              ),
              tip("Sphere first, face later", "Do not learn the anatomy of light on portraits. A sphere, cube and cylinder give complete understanding. Only then transfer it to complex forms."),
              warn("Reflected light must be darker than the key light. The most common beginner mistake is too bright a reflected light, which breaks the form."),
              keys(["Alt + click", "Sample color"], ["X", "Swap colors"], ["Ctrl/Cmd + Alt + Z", "Undo"], ["Shift + Alt", "Sample color"]),
              exercise("Sphere study", "Paint three spheres lit from different directions.", "A sphere with hard light", "A sphere with soft light", "A sphere with clear reflected light")
            ]
          ),
          l("p-04", "Color in painting", 15, 50,
            "Color is temperature and relationship, not a list of pretty shades.",
            [
              lead("In digital painting it is easiest to overdo saturation. Real paintings are more muted than they seem — only against a neutral background does color gain strength."),
              h("Temperature and relationships"),
              p("Every color can be described as warmer or cooler relative to its neighbor. Warm light + cool shadows is the classic combination. What matters more than the shade itself is the relationship between spots."),
              list(
                "Do not use pure black for shadows — mix color with a touch of coolness.",
                "Skin: cool shadows, warm midtones, gentle reds in transitions.",
                "Greens: add yellow in the lights, blue in the shadows.",
                "Limit the palette to 4–6 colors and build variations."
              ),
              demo("color"),
              tip("A limited palette", "Pick three base colors and mix them with each other. Limitation forces you to think about relationships and gives a coherence you will not achieve with a hundred swatches."),
              warn("Do not mix colors with the Hue slider in circles. That leads to mud. Change brightness and temperature within one color family."),
              keys(["Ctrl/Cmd + U", "Hue/Saturation"], ["Alt + click", "Sample"], ["X", "Swap"], ["D", "Default colors"]),
              exercise("Limited palette", "Paint a scene with four colors, without using black.", "Four base colors", "Warm light / cool shadow", "No pure black in shadows")
            ]
          ),
          l("p-05", "Still life study", 18, 60,
            "The full process: from observation, through block-in, to finishing.",
            [
              lead("Still life is the best training ground. No excuses about anatomy, motion or plot. There is light, form and time. You will complete a full study in five stages."),
              h("Stages of work"),
              steps(
                "Observation and thumbnails — three small composition versions, choose one.",
                "Block-in — large value spots, no detail, 30–50 px brush.",
                "Form — refine terminators, shadows and reflected lights.",
                "Color — local colors and temperature while keeping values.",
                "Finishing — sharpest detail at the focal point, the rest soft."
              ),
              tip("Work from general to specific", "If you are painting wood texture during block-in, stop. Detail on the wrong form is wasted time. Mass first, texture later."),
              warn("Do not finish everything at once. Pick one focal point and polish it the most. The eye needs a place to rest."),
              keys(["Ctrl/Cmd + T", "Transform"], ["Ctrl/Cmd + J", "Duplicate"], ["Alt + click", "Sample"], ["Ctrl/Cmd + Z", "Undo"]),
              exercise("Full study", "Paint a still life of 3–5 objects in a single light source.", "Thumbnail and composition choice", "Value block-in", "Focal point and finishing")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: painting foundations",
      questions: [
        {
          q: "What does a well-painted image start with?",
          options: ["Contour", "Value", "Detail", "Texture"],
          answer: 1,
          explain: "Value builds form and readability. Color and detail come later. A grayscale test shows whether the image works."
        },
        {
          q: "What is the terminator in painting light?",
          options: ["The darkest point of the shadow", "The border between light and shadow", "The brightest reflection", "The cast shadow"],
          answer: 1,
          explain: "The terminator is the transition zone between the lit area and the shadow. It is usually soft and describes the shape of the form."
        },
        {
          q: "Why should you not use pure black in shadows?",
          options: ["It is too bright", "It robs shadows of color and depth", "It cannot be saved", "It works only in CMYK"],
          answer: 1,
          explain: "Pure black flattens the shadow. Adding coolness or local color makes the shadow feel alive and natural."
        },
        {
          q: "What does limiting the palette to 4–6 colors give?",
          options: ["Coherence and better color relationships", "Faster export", "Higher resolution", "Automatic shadows"],
          answer: 0,
          explain: "A limited palette forces you to think about relationships and temperature, and the image becomes coherent. Too many colors lead to chaos."
        }
      ]
    }
  });

  c({
    id: "swiatlo",
    path: "painting",
    title: "Light and material",
    subtitle: "Cinematic light, convincing materials and depth that pulls you into the scene.",
    description: "A course for illustrators who want to go beyond a correct study. We learn to direct light, paint metal, skin, fabric and glass, and build atmosphere that tells a story.",
    level: "Advanced",
    hours: 5,
    palette: ["#ffd08a", "#7ee0c3"],
    motif: "glow",
    outcomes: [
      "You design scene lighting like a director.",
      "You paint convincing materials with different textures.",
      "You build depth through atmosphere and perspective.",
      "You carry out a full fantasy scene from sketch to render."
    ],
    modules: [
      {
        title: "Directing light",
        lessons: [
          l("p-06", "Cinematic light", 16, 60,
            "Key, fill, rim — three lights that build mood and separate the hero from the background.",
            [
              lead("In film, light is not there to illuminate. It is there to tell a story. Three sources — key, fill and rim — are enough to build drama, intimacy or dread."),
              h("Three roles of light"),
              list(
                "Key light — the main source, defines direction and form. Usually the brightest.",
                "Fill light — fills shadows without removing their character. Often cooler.",
                "Rim light — separates the silhouette from the background, builds depth and a “cinematic” feel.",
                "Practical — a source visible in the frame (lamp, fire), motivates the rest of the light."
              ),
              steps(
                "Choose the point where the key light sits and justify it in the scene.",
                "Place the fill 2–3 stops darker on the opposite side.",
                "Add rim light on the silhouette edge — a thin, bright strip.",
                "Check that all shadows share a consistent direction.",
                "Add practicals only when they help tell the story."
              ),
              tip("Motivated light", "Every light should have a source in the scene — a window, fire, the moon. The viewer does not have to see it, but must feel it exists. That is the difference between “pretty” and believable."),
              warn("Do not light everything evenly. Darkness is as important as light. If there is no shadow, there is no form."),
              keys(["B", "Brush"], ["Alt + click", "Sample"], ["Ctrl/Cmd + Y", "Grayscale"], ["Ctrl/Cmd + U", "Color"]),
              exercise("Three lights", "Paint a portrait with clear key, fill and rim light.", "Three different light temperatures", "Consistent shadow direction", "Rim light separating the silhouette")
            ]
          ),
          l("p-07", "Materials: metal, skin, fabric, glass", 17, 60,
            "Material is not texture. It is how a surface reacts to light.",
            [
              lead("Beginners paint “metal” by adding sharp glints. But metal is defined mainly by reflections of its surroundings, not by its own color. Every material has a different response to light."),
              h("Four characters"),
              list(
                "Metal — high reflections, sharp contrasts, color comes from the surroundings.",
                "Skin — soft specular, subsurface scattering (reds in transitions).",
                "Fabric — matte, diffuse, texture detail more important than gloss.",
                "Glass — transparency, refraction, clear reflections and a cast shadow."
              ),
              steps(
                "Decide whether the material is glossy or matte.",
                "Paint the base color and form without texture.",
                "Add reflections and specular highlights following the light direction.",
                "Add micro-texture only at the end, at the focal point.",
                "Check whether the material reads at a small size."
              ),
              tip("Reflections tell the truth", "Metal reflects what surrounds it. If you paint a golden sword in a forest, its surface should carry green reflections. That instantly adds believability."),
              warn("Do not use one texture for everything. Texture is an addition; form and light must work first."),
              keys(["B", "Brush"], ["S", "Clone"], ["Ctrl/Cmd + Alt + Z", "Undo"], ["Alt + click", "Sample"]),
              exercise("Four studies", "Paint four small spheres: metal, skin, fabric and glass.", "Four different responses to light", "A shared light source", "Readability without texture")
            ]
          ),
          l("p-08", "Atmosphere and depth", 15, 55,
            "Air is invisible until it starts telling you about distance.",
            [
              lead("Atmospheric perspective is one of the simplest ways to create depth: the farther away, the lighter, less contrasty and cooler. Fog, dust and volumetric light strengthen the effect."),
              h("Three tools of depth"),
              list(
                "Atmospheric perspective — brightening and desaturating the distance.",
                "Fog — layers of semi-transparent air between planes.",
                "Volumetric light — visible rays that reveal the volume of air."
              ),
              steps(
                "Split the scene into three planes: foreground, midground, distance.",
                "Reduce contrast and saturation in each further plane.",
                "Add a fog layer between planes using a soft brush and Screen.",
                "Add light rays only where their source is.",
                "Check that the foreground still draws the eye."
              ),
              tip("Fog is not gray", "The color of fog depends on light. At dawn it is pink, at night blue, in a forest greenish. Match it to the scene palette."),
              warn("Too much fog kills contrast and depth. Layers should be subtle — three thin layers are better than one dense."),
              keys(["B", "Brush"], ["Ctrl/Cmd + Alt + G", "Clipping"], ["Ctrl/Cmd + Shift + A", "Camera Raw"], ["Ctrl/Cmd + Y", "Grayscale"]),
              exercise("Three planes", "Build a landscape with three clear planes and fog.", "Different contrast in each plane", "Fog colored by the light", "A readable foreground")
            ]
          ),
          l("p-09", "Case study: fantasy scene", 20, 65,
            "A full project: a castle on a cliff, a storm, a lone wanderer. From brief to final render.",
            [
              lead("Brief: “A lone wanderer reaches a castle on a cliff as a storm rolls in”. Horizontal format, small hero, monumental scene. Goal: key art for a fantasy game."),
              h("Process"),
              steps(
                "Thumbnails: ten miniatures, choose three, refine one.",
                "Value block: sky, cliff, castle, character — four masses of different brightness.",
                "Perspective: horizon line, cliff convergence, scale of the castle.",
                "Light: cool storm light from behind, a warm accent from a castle window.",
                "Atmosphere: rain, fog, clouds, rays breaking through the clouds.",
                "Detail: castle, character, grass on the cliff — only at focal points.",
                "Grading and finishing: contrast, grain, vignette."
              ),
              tip("The hero as scale", "A small figure against enormous scenery tells of loneliness and the scale of the world. Place them at the intersection of leading lines, but not in the center — let the scene overwhelm them."),
              warn("Do not paint every brick of the castle. From a distance, silhouette and light matter. Detail in a place nobody looks at is wasted time."),
              keys(["Ctrl/Cmd + R", "Rulers"], ["Ctrl/Cmd + T", "Transform"], ["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Tab", "Hide panels"]),
              exercise("Your own scene", "Build the fantasy scene from the brief with one focal point.", "Ten thumbnails", "Three planes and atmosphere", "Character as a scale element")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: light and material",
      questions: [
        {
          q: "What is rim light for?",
          options: ["Filling shadows", "Separating the silhouette from the background", "Changing skin color", "Sharpening"],
          answer: 1,
          explain: "Rim light is a bright strip on the silhouette edge. It separates the hero from the background and builds cinematic depth."
        },
        {
          q: "What characterizes metal most?",
          options: ["A matte surface", "Reflections of the surroundings and sharp contrasts", "No highlights", "A pure local color"],
          answer: 1,
          explain: "Metal has almost no color of its own — it reflects its surroundings. High contrasts and clear reflections are key."
        },
        {
          q: "How does atmospheric perspective work?",
          options: ["It adds contrast in the distance", "It brightens and desaturates distant planes", "It sharpens the background", "It removes fog"],
          answer: 1,
          explain: "The farther away, the more air between the viewer and the object. That is why distant planes are lighter, less contrasty and cooler."
        },
        {
          q: "Why should light be “motivated”?",
          options: ["To make it brighter", "To have a source in the scene and be believable", "To make it cheaper", "To increase saturation"],
          answer: 1,
          explain: "Motivated light has a believable source in the world of the scene — a window, fire, the moon. The viewer does not have to see it, but feels it exists."
        }
      ]
    }
  });

  c({
    id: "postac",
    path: "painting",
    title: "Character: anatomy and expression",
    subtitle: "Head, hands, gesture — a character that looks like someone, not a mannequin.",
    description: "Anatomy in painting is not about drawing muscles. It is about understanding proportion, weight and gesture. We work from head construction, through hands, to expression and a concept art portfolio.",
    level: "Advanced",
    hours: 4.5,
    palette: ["#f2a3c0", "#9a7bff"],
    motif: "rings",
    outcomes: [
      "You build a head by proportion, not by accident.",
      "You paint hands and gesture with weight.",
      "You build expression and story into the silhouette.",
      "You prepare concept art for your portfolio."
    ],
    modules: [
      {
        title: "Construction",
        lessons: [
          l("p-10", "Head and face proportions", 15, 55,
            "The Loomis method and planes — construction that works from every angle.",
            [
              lead("A face is not a collection of eyes, nose and mouth. It is a solid: a ball for the cranium, a wedge for the jaw and planes that catch light. If construction is right, likeness appears on its own."),
              h("The Loomis method"),
              p("Start with a sphere, divide it in half, add the jaw wedge and a proportion grid. Eyes sit on the center line, the nose halfway between eyes and chin, the mouth one third of that distance. It is a skeleton you can rotate."),
              steps(
                "Draw a sphere and mark the center line of the face.",
                "Add the jaw wedge and divide into three equal parts: forehead, nose, chin.",
                "Place eyes, nose and mouth on the grid.",
                "Build planes: forehead, cheeks, eye sockets, jaw.",
                "Only now look for likeness and detail."
              ),
              tip("Draw from different angles", "The same head in three views — profile, 3/4, front. If construction works in all of them, you can paint any pose."),
              warn("Do not copy the contour of a photo. You will learn one face and one angle. Construction lets you draw from imagination."),
              keys(["B", "Brush"], ["Ctrl/Cmd + T", "Transform"], ["Alt + click", "Sample"], ["Ctrl/Cmd + Shift + N", "New layer"]),
              exercise("Head in three views", "Build the same head in profile, 3/4 and front view.", "Visible construction", "Consistent proportions", "Planes of light")
            ]
          ),
          l("p-11", "Hands, gesture and anatomy", 14, 55,
            "Hands say more than a face. Learn to build them, not trace them.",
            [
              lead("Hands are hard because they have the most joints and the least margin for error. But they can be simplified into solids: the palm is a wedge, fingers are cylinders, the thumb a separate angled cylinder. The rest is light."),
              h("Solids instead of contour"),
              p("Instead of drawing finger by finger, block the whole hand as one mass, then divide it into segments. The thumb has its own rhythm and should be built separately — it is the most common mistake."),
              list(
                "Palm: a wedge, wider at the fingers, narrower at the wrist.",
                "Fingers: three cylinders tapering toward the tip.",
                "Thumb: a separate angled cylinder, not a fifth finger.",
                "Gesture: grip first, muscle tension later."
              ),
              tip("Draw your own hands", "The best model is at hand. Take photos of your hand in different gestures and paint from them, but always build the solid, never copy the contour."),
              warn("Do not draw all fingers on one plane. The hand is twisted, fingers have different lengths and angles. A flat hand looks like a glove."),
              keys(["B", "Brush"], ["E", "Eraser"], ["Alt + click", "Sample"], ["Ctrl/Cmd + Alt + Z", "Undo"]),
              exercise("Five gestures", "Paint five hands in different gestures, building solids.", "Five different gestures", "Visible construction", "Consistent light")
            ]
          )
        ]
      },
      {
        title: "Expression and portfolio",
        lessons: [
          l("p-12", "Expression and storytelling", 13, 50,
            "A character must want something. Otherwise they are just a figure in a frame.",
            [
              lead("Expression is not a facial expression. It is the whole silhouette: tension in the shoulders, weight on one leg, direction of gaze. The viewer reads the story from posture before seeing the face."),
              h("The silhouette speaks first"),
              p("Fill the character with solid black and check whether you can still tell what they are doing. If the silhouette is unreadable, no detail will help. Gesture must be visible from far away."),
              list(
                "Line of action — one curve carrying weight and intention.",
                "Contrapposto — opposing tensions in hips and shoulders.",
                "Direction of gaze — leads the viewer's eye through the frame.",
                "Tension — a clenched hand, raised shoulder, thrust neck."
              ),
              tip("Draw a story, not a pose", "Instead of “a character stands”, write “a character waits for someone who is late”. Different tension, different silhouette. Context changes everything."),
              warn("Do not pose characters perfectly frontal and symmetrical unless the scene is an ID portrait. Asymmetry gives life."),
              keys(["Ctrl/Cmd + T", "Transform"], ["B", "Brush"], ["Alt + click", "Sample"], ["Tab", "Hide panels"]),
              exercise("A silhouette with a story", "Paint three versions of the same character, each with a different intention.", "Three readable silhouettes", "Different tensions", "A story without a face")
            ]
          ),
          l("p-13", "Concept art for your portfolio", 14, 55,
            "How to turn skills into a project you can show a client.",
            [
              lead("A concept art portfolio is not a gallery of pretty pictures. It is proof that you can solve a visual problem: design a character, environment or prop to a brief and show the process."),
              h("Presentation structure"),
              list(
                "Brief and moodboard — show that you understand the task.",
                "Sketches — 3–5 variants, not one “perfect” one.",
                "Choice and rationale — why this direction.",
                "Final render — clean, readable, in context.",
                "Details and variants — proof of depth of thought."
              ),
              steps(
                "Pick one theme and write a half-page brief for it.",
                "Collect a moodboard and define the palette and light.",
                "Make a series of thumbnails and choose three directions.",
                "Refine one final render and two details.",
                "Assemble the presentation: brief, process, final, conclusions."
              ),
              tip("One project, a full story", "Better to show one project from brief to final than ten random images. A client buys the process, not a single render."),
              warn("Do not show everything. A portfolio is a selection, not an archive. Five strong works beat thirty average ones."),
              keys(["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Ctrl/Cmd + Alt + S", "Save a Copy"], ["Ctrl/Cmd + Shift + S", "Save As"], ["Ctrl/Cmd + 0", "Fit"]),
              exercise("Mini portfolio", "Build a presentation of one concept art project.", "Brief and moodboard", "Three variants", "Render and details")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: character",
      questions: [
        {
          q: "What is the basis of head construction in the Loomis method?",
          options: ["The face contour", "A ball for the cranium and a wedge for the jaw", "Skin color", "Eye details"],
          answer: 1,
          explain: "Loomis starts with a cranium ball and a jaw wedge, and only then divides the face into proportions. It is construction you can rotate."
        },
        {
          q: "What is the easiest way to build a hand?",
          options: ["Draw finger by finger", "Treat it as a wedge and cylinders", "Copy the contour", "Always hide it in a pocket"],
          answer: 1,
          explain: "The palm is a wedge, fingers are cylinders, and the thumb has its own rhythm. Solids are easier to rotate and light than a contour."
        },
        {
          q: "What should a character's silhouette tell?",
          options: ["Clothing color", "Intention and story", "The number of layers", "The brush type"],
          answer: 1,
          explain: "A black silhouette should be readable and tell what the character is doing and wants. Details are secondary."
        },
        {
          q: "What should a concept art portfolio contain?",
          options: ["Only final renders", "Brief, process and final", "Only sketches", "Random images"],
          answer: 1,
          explain: "The client wants to see how you think: brief, variants, rationale and final. Process is part of the product."
        }
      ]
    }
  });

  c({
    id: "masterclass",
    path: "painting",
    title: "Masterclass: production and portfolio",
    subtitle: "From brief to delivery. How to work like a studio, not a hobby.",
    description: "The final stage: a professional pipeline, client communication, feedback and presentation. For people who want to turn skills into commissions and a coherent portfolio.",
    level: "Expert",
    hours: 3,
    palette: ["#7ee0c3", "#ffb37a"],
    motif: "grid",
    outcomes: [
      "You translate a brief into an art direction.",
      "You build a repeatable production pipeline.",
      "You prepare a portfolio and present a project to a client.",
      "You work with feedback without losing quality."
    ],
    modules: [
      {
        title: "Production",
        lessons: [
          l("x-01", "Brief, moodboard and art direction", 13, 55,
            "The most important professional skill: turning the client's words into visual decisions.",
            [
              lead("The client does not speak the language of art. They say “make it epic, but not aggressive”. Your job is to translate that into light, palette, composition and detail level — before you touch a brush."),
              h("A brief in five questions"),
              list(
                "Who is the audience and in what context will they see the image?",
                "What mood should dominate? Give three adjectives.",
                "Which elements are mandatory and which are forbidden?",
                "What format, resolution and deadline?",
                "What does success look like? What should the client feel?"
              ),
              steps(
                "Write down the brief in your own words and send it to the client for confirmation.",
                "Collect a moodboard: 8–12 images, not only from your industry.",
                "Extract shared traits: palette, light, texture, composition.",
                "Propose two directions, not one — give a choice, but narrow it.",
                "Set milestones: sketch, color, final."
              ),
              tip("A moodboard is a contract", "A moodboard shows the client exactly what they are buying. If they approve the direction, later notes about “a different vibe” are easier to resolve."),
              warn("Do not start work without written confirmation of the brief. A concept change halfway through is the most common cause of unpaid hours."),
              keys(["Ctrl/Cmd + N", "New document"], ["Tab", "Hide panels"], ["F", "Full screen"], ["Ctrl/Cmd + 0", "Fit"]),
              exercise("Brief and moodboard", "Write a brief for your own project and build a moodboard.", "A half-page brief", "A moodboard of 8–12 images", "Two art directions")
            ]
          ),
          l("x-02", "Pipeline: from sketch to final render", 16, 60,
            "A repeatable process that lets you work fast and without chaos.",
            [
              lead("A professional pipeline is not a rigid procedure. It is a set of quality gates that let you stop a project before a mistake becomes expensive. Each stage has its own goal and acceptance criteria."),
              h("Five stages"),
              steps(
                "Discovery — brief, references, constraints. Goal: shared understanding.",
                "Sketch — composition and values. Goal: a readable scene at 5 cm.",
                "Color rough — palette and light. Goal: mood without detail.",
                "Render — form, materials, detail. Goal: an image ready to present.",
                "Polish — grading, grain, export. Goal: a coherent final file."
              ),
              list(
                "Do not move on until the stage meets its criterion.",
                "Save versions: v01, v02, final. Never overwrite the final.",
                "Work in layer groups and name everything.",
                "Take breaks — the eye tires faster than the hand."
              ),
              tip("The 80/20 rule", "80% of the effect comes from 20% of the time — at the sketch and color rough stage. If those are strong, the rest is refinement. If not, no render will fix it."),
              warn("Do not send the client a messy PSD. A flattened version for presentation, PSD for production, names as agreed."),
              keys(["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Ctrl/Cmd + Alt + S", "Save a Copy"], ["Ctrl/Cmd + Shift + S", "Save As"], ["Ctrl/Cmd + J", "Duplicate"]),
              exercise("Pipeline dry run", "Run a small project through all five stages.", "Five saved stages", "Acceptance criteria", "Version names")
            ]
          ),
          l("x-03", "Portfolio, client and feedback", 14, 55,
            "How to show work, take notes and build a reputation.",
            [
              lead("A portfolio is not a list of images. It is an argument: “I can solve this type of problem”. The client is not buying pixels, they are buying confidence that you will deliver on time."),
              h("A portfolio that works"),
              list(
                "Choose a specialization — at least at the presentation level.",
                "Show the process, not just the final. Brief, variants, decisions.",
                "Three to five best projects instead of thirty average ones.",
                "State what problem you solved, not just what brush you used.",
                "Keep the visual consistency of the site and how you describe work."
              ),
              h("Feedback without drama"),
              p("Client feedback is information about what they did not understand from the brief or what does not work in the image. Do not defend your first version — ask questions. “What exactly is not working: mood, readability, color?”"),
              steps(
                "Repeat the note in your own words and confirm it.",
                "Separate the problem from the proposed solution.",
                "Offer two options: minimal and bolder.",
                "Make changes in a new version while keeping the previous one.",
                "Summarize what was changed and why."
              ),
              tip("Show it in context", "Present the image in a mockup — on a cover, poster, screen. The client understands scale and mood more easily when they see a product, not a file on a black background."),
              warn("Do not accept notes like “make it nicer”. Ask for specifics: what should be different, for whom, why. Without that you cannot work."),
              keys(["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Ctrl/Cmd + Alt + S", "Save a Copy"], ["Ctrl/Cmd + 0", "Fit"], ["Tab", "Hide panels"]),
              exercise("Client package", "Prepare a presentation of one project: brief, process, final, mockup.", "Three to five works", "A problem statement", "A mockup and a print-ready file")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: production",
      questions: [
        {
          q: "Why create a moodboard?",
          options: ["To decorate the portfolio", "To show the client the visual direction", "To increase resolution", "To shorten render time"],
          answer: 1,
          explain: "A moodboard is a visual agreement: it shows what the client is buying and reduces the risk of misunderstanding at the final stage."
        },
        {
          q: "At which stage is the most value created?",
          options: ["Polish", "Sketch and color rough", "Export", "Retouching"],
          answer: 1,
          explain: "Composition, values and mood decide how the image is received. Detail will not save a weak sketch."
        },
        {
          q: "How to react to vague feedback “make it nicer”?",
          options: ["Make a random change", "Ask for specifics: what, for whom, why", "Ignore it", "Redo the whole project"],
          answer: 1,
          explain: "Vague feedback must be translated into concrete criteria. Asking about the goal and audience avoids guessing."
        },
        {
          q: "What should a portfolio include?",
          options: ["All works", "Selected projects with shown process", "Only sketches", "Only renders without description"],
          answer: 1,
          explain: "A portfolio is a selection of the strongest works. Showing process proves you can think and solve problems, not just paint."
        }
      ]
    }
  });
})();
