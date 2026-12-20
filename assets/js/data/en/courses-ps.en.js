/* WARSTWA — English: Track 01 — Photoshop */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;

  c({
    id: "fundamenty",
    path: "photoshop",
    title: "Photoshop foundations",
    subtitle: "Interface, documents and layers — the foundation every project stands on.",
    description: "We start with the things professionals do by reflex: tidiness in the panels, deliberate document settings and working on layers. After this course Photoshop stops being a collection of buttons and becomes a predictable tool.",
    level: "Basics",
    hours: 3.5,
    palette: ["#5b7cfa", "#7ee0c3"],
    motif: "layers",
    outcomes: [
      "You set up a workspace for retouching and painting in seconds.",
      "You choose resolution, color profile and bit depth without guessing.",
      "You build an image on layers, groups and Smart Objects.",
      "You master selections, transformations and non-destructive work."
    ],
    modules: [
      {
        title: "Get to know the workshop",
        lessons: [
          l("f-01", "An interface that works for you", 9, 40,
            "Instead of fighting the panels, you set up your workspace once and forget the clutter.",
            [
              lead("Most people open Photoshop and see forty-seven buttons. Professionals see three zones: tools, canvas and control. Once you separate them, the interface stops getting in the way."),
              h("Three zones, one logic"),
              p("On the left are the tools — from selection to brush. In the middle is the document, the only place where the image is actually created. On the right are the panels: layers, history, properties, swatches. Every action goes through the same three zones, whether you retouch a portrait or paint a concept piece."),
              list(
                "Toolbar — keep it collapsed to two columns and learn shortcuts instead of clicking.",
                "Document — zoom to 100% (Ctrl/Cmd + 1) to judge pixels, not illusions.",
                "Panels — Layers always on top. History right below. The rest only when you work with them."
              ),
              h("Shortcuts that stick in your fingers"),
              p("You do not need to know all of them. The five below save more time than any plugin."),
              keys(["V", "Move"], ["B", "Brush"], ["Ctrl/Cmd + T", "Transform"], ["Tab", "Hide panels"], ["F", "Full screen mode"]),
              tip("Build your own workspace", "Drag Layers, Properties and History into one place, then save the layout via Window → Workspace → New Workspace. A separate “Retouch” and “Painting” profile switches with one click."),
              warn("Do not install plugins until you master the basics. Most beginner problems are not missing tools but missing order in the file."),
              exercise("Set up the workshop in 10 minutes", "Close everything you do not use and build your working environment from scratch.", "Save the workspace as “Workshop”", "Put Layers at the top of the right column", "Switch to full screen mode and back with F")
            ]
          ),
          l("f-02", "Document, pixels and color", 11, 40,
            "Three decisions at the start determine whether the file will be sharp, fast and print-ready.",
            [
              lead("The most expensive mistake in Photoshop happens before the first stroke: in the wrong document. Too small, too large, wrong profile — each of these comes back later with interest."),
              h("A pixel is not a point"),
              p("A pixel is a unit of the image. PPI (pixels per inch) describes how densely pixels are laid out in print — it does not change their number. That is why a 3000 × 2000 px file makes sense both at 72 ppi on screen and at 300 ppi in print; only the physical print size changes."),
              h("Three decisions in the New Document dialog"),
              steps(
                "Choose the destination: screen (sRGB, 72 ppi), print (Adobe RGB, 300 ppi) or matte painting (16 bits, sRGB).",
                "Set pixels, not centimeters. 1920 × 1080 px is a safe start for the web; 3000 px on the long edge for a portfolio.",
                "Enable 16 bits if you plan heavier grading. More tonal data means fewer bands on gradients."
              ),
              tip("The color profile matters", "For web publishing work in sRGB. Adobe RGB helps in print and photography, but sent to a browser without conversion it looks washed out. Convert deliberately: Edit → Convert to Profile."),
              warn("Do not upscale a photo that is meant for a billboard. Photoshop will smooth pixels but will not invent detail. Go back for a better source file."),
              keys(["Ctrl/Cmd + Alt + I", "Image Size"], ["Ctrl/Cmd + Alt + C", "Canvas Size"], ["Ctrl/Cmd + 1", "Zoom 100%"], ["Ctrl/Cmd + 0", "Fit to screen"]),
              exercise("Two documents, two worlds", "Create a file for a web page and a file for A4 print. Compare the actual print size in the Image Size dialog.", "1920 × 1080 px, sRGB, 72 ppi", "2480 × 3508 px, Adobe RGB, 300 ppi", "Check how the size in cm changes without changing the pixel count")
            ]
          ),
          l("f-03", "Layers — the logic of the stack", 10, 40,
            "Layers are not a file list. They are the order through which we read the whole image.",
            [
              lead("A layer is a transparent sheet of film. Each next one covers what is below — or blends with it according to the chosen mode. Understanding this single rule solves most problems with files that “break on their own”."),
              h("Order is content"),
              p("The top layer wins. That is why a shadow must lie over the body, fog over the mountains and text over the background. Groups are not cosmetic: they let you apply a shared mask, opacity and blend mode to a whole scene."),
              list(
                "Name your layers. “Layer 14 copy 3” is a debt you pay at 2 a.m.",
                "Group by function: background, characters, light, atmosphere, corrections.",
                "Keep corrections at the top of the stack so they affect the whole — unless you deliberately limit them with a mask."
              ),
              h("Blend mode is a decision, not decoration"),
              p("Opacity says how much of the layer you see. Blend mode says how it behaves. Multiply darkens and deepens shadows, Screen brightens, Overlay boosts contrast. Before reaching for a new layer, check whether the existing one simply needs a different mode."),
              demo("blend"),
              tip("Smart Object from minute one", "Right-click the layer → Convert to Smart Object before applying a filter or transform. You can return to the original without quality loss, and the filters stay editable."),
              keys(["Ctrl/Cmd + J", "Duplicate layer"], ["Ctrl/Cmd + G", "Group"], ["Alt + click the eye icon", "Isolate layer"], ["Ctrl/Cmd + E", "Merge down"]),
              exercise("Take an image apart into layers", "Open any photo and recreate its structure without using the eraser.", "Background, character, light, atmosphere — at least four layers", "Every layer has a descriptive name", "Everything wrapped in a sensibly named group")
            ]
          ),
          l("f-04", "Selections and transformations", 12, 40,
            "A precise selection is half the success in retouching and the most common reason something “looks wrong”.",
            [
              lead("A selection is a contract with Photoshop: “from now on you change only this fragment”. The better you define it, the less correction work you need. Feathering will not fix a bad outline — it will only blur the mistake."),
              h("Four tools, four situations"),
              list(
                "Marquee (M) — simple shapes, crops, blocks. Shift adds, Alt subtracts.",
                "Lasso (L) — quick, irregular areas; Polygonal Lasso for architectural edges.",
                "Object Selection — selects an object in one click, a great start for further refinement.",
                "Quick Selection (W) — you paint the selection with a brush; ideal for hair and fabric."
              ),
              h("Transforming without losing quality"),
              steps(
                "Select an area or the whole layer and turn on Free Transform (Ctrl/Cmd + T).",
                "Hold Shift to keep proportions; Alt to scale from the center.",
                "Right-click → Warp when you want to fit a grid to perspective.",
                "Confirm with Enter. If you scale a Smart Object, you can return to the original at any time."
              ),
              warn("Every regular transformation destroys pixels. Repeat it five times and the image loses sharpness. Smart Objects solve the problem once and for all."),
              keys(["M", "Marquee"], ["L", "Lasso"], ["W", "Quick Selection"], ["Ctrl/Cmd + D", "Deselect"], ["Shift + F6", "Feather"]),
              exercise("Cut out an object without the eraser", "Use Object Selection, then refine the edge with a mask. The eraser cannot take part.", "Select the object in the photo", "Turn the selection into a layer mask", "Refine the edge with black and white brushes on the mask")
            ]
          ),
          l("f-05", "Non-destructive workflow", 13, 40,
            "Work so that a week later you can reopen the file and change every decision.",
            [
              lead("Good Photoshop work is not about nothing ever breaking. It is about everything being reversible. That is the difference between a file you send to a client and a file you return to after their feedback."),
              h("Four layers of control"),
              list(
                "Adjustment Layer — a color or contrast correction you can turn off at any moment.",
                "Layer Mask — hides fragments without deleting them.",
                "Smart Filter — a filter you can change or disable after the fact.",
                "Smart Object — the image source you can always return to."
              ),
              h("A mask instead of an eraser"),
              steps(
                "Add a layer with content and click the mask icon at the bottom of the Layers panel.",
                "A black brush hides, a white brush reveals. Alt + click the mask shows it in full.",
                "Soften the edge by painting with a soft brush at low opacity — that gives natural transitions.",
                "Never delete a mask until you are sure you will not return to the hidden fragment."
              ),
              tip("Corrections on their own layer", "Instead of Image → Adjustments, use an adjustment layer. Curves, Hue/Saturation and Color Balance then affect everything below, and you keep full control."),
              keys(["Ctrl/Cmd + Shift + N", "New layer"], ["Alt + click the mask", "Show mask"], ["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Ctrl/Cmd + Z", "Undo"]),
              exercise("Rebuild the file from scratch", "Open any project and replace every destructive operation with an adjustment layer or mask.", "At least two adjustment layers", "One mask with a soft edge", "One Smart Filter on a Smart Object")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: foundations",
      questions: [
        {
          q: "Which blend mode best brightens the image while keeping natural transitions in highlights?",
          options: ["Multiply", "Screen", "Difference", "Darken"],
          answer: 1,
          explain: "Screen brightens by inverting and multiplying values — brighter pixels give a brighter result, and transitions stay soft. Multiply darkens."
        },
        {
          q: "What does a layer mask do?",
          options: ["Permanently deletes image fragments", "Hides fragments without deleting them", "Changes the layer resolution", "Merges the layer with the background"],
          answer: 1,
          explain: "A mask is a grayscale channel: white shows, black hides. You can reverse the decision at any time by painting the mask again."
        },
        {
          q: "What resolution is the standard for a photo intended for print?",
          options: ["72 ppi", "150 ppi", "300 ppi", "600 ppi"],
          answer: 2,
          explain: "300 ppi is the standard for offset printing and most publications. 72 ppi is for screens; 600 ppi is used only in special cases."
        },
        {
          q: "Which format will store layers, masks and Smart Objects?",
          options: ["JPG", "PNG", "PSD", "GIF"],
          answer: 2,
          explain: "PSD (or PSB for very large files) keeps the full project structure. JPG and PNG flatten the image into a single layer."
        }
      ]
    }
  });

  c({
    id: "maski",
    path: "photoshop",
    title: "Masks and precise selections",
    subtitle: "Cutting without compromise: hair, fur, glass and everything with a complicated edge.",
    description: "A mask is the heart of the non-destructive workflow. You will learn to think in channels, refine edges without losing detail, and use paths where pixels are not enough.",
    level: "Intermediate",
    hours: 4,
    palette: ["#7ee0c3", "#5b7cfa"],
    motif: "rings",
    outcomes: [
      "You build masks from scratch and repair them without hurry.",
      "You cut out hair and fur in Select and Mask without dirty outlines.",
      "You use channels and luminosity for difficult selections.",
      "You create vector masks with the Pen tool and paths."
    ],
    modules: [
      {
        title: "The logic of a mask",
        lessons: [
          l("m-01", "A mask is not an eraser", 12, 45,
            "Before advanced selections, you need to feel what a mask really is.",
            [
              lead("The eraser deletes pixels. A mask simply does not show them. Sounds like a detail, but it is the difference between a file you can fix a month later and a file you have to redo from scratch."),
              h("One channel, two values"),
              p("A layer mask is a grayscale image. White means full visibility, black full concealment, and gray partial transparency. The mask edge is simply a gradient — the softer it is, the more natural the transition."),
              steps(
                "Add a mask to the layer with the icon at the bottom of the Layers panel.",
                "Paint with a black brush to hide, white to reveal.",
                "Alt + click the mask to see it as an image. Return with the same shortcut.",
                "Soften the edge with a low-Flow brush, not Gaussian Blur — you keep control."
              ),
              tip("Work on a copy of the mask", "Before you paint aggressively, duplicate the mask (Ctrl/Cmd + J on the mask). If you overdo it, you return to the starting version with one click."),
              warn("A black brush on the mask does nothing when the layer is active instead of the mask. Always check that a white border surrounds the mask thumbnail."),
              keys(["Alt + click the mask", "Preview mask"], ["Ctrl/Cmd + I", "Invert mask"], ["Shift + click the mask", "Disable mask"], ["\\", "Paint on mask quickly"]),
              exercise("Mask in practice", "Cut out a simple object and build its shadow using the mask alone.", "A mask with a soft edge", "A separate layer for the shadow", "Shadow darkened with Multiply and limited by a mask")
            ]
          ),
          l("m-02", "Select and Mask — edges without compromise", 14, 45,
            "The most important dialog in all of Photoshop if you make a living from cutouts.",
            [
              lead("Select and Mask is not a single button. It is a set of decisions: how much detail to keep, how much to smooth the edge and what to do with pixels that picked up the background color. Most mistakes come from haste, not from missing features."),
              h("Order matters"),
              p("First a rough selection, then Refine Edge, finally the mask. If you start with detail on a bad outline, every next slider only makes it worse."),
              steps(
                "Select the object with Object Selection or Quick Selection.",
                "Enter Select and Mask and set View to On Layers or Black & White.",
                "Increase Radius for soft edges, leave Feather at 0–0.5 px.",
                "Enable Decontaminate Colors to remove background color from semi-transparent pixels.",
                "Set Output to New Layer with Layer Mask — never bake into pixels."
              ),
              tip("Hair and fur", "Instead of increasing Radius, paint the difficult areas with the Refine Edge Brush. It works locally and does not blur the skin contour. Check the result against black and white backgrounds."),
              warn("Do not set Output to “Selection”. You lose the main advantage of this operation — the ability to return to the edge."),
              keys(["Shift + F6", "Feather"], ["Ctrl/Cmd + Alt + R", "Select and Mask"], ["[ / ]", "Brush size"], ["X", "Swap brush color"]),
              exercise("Cut a portrait from its background", "Use Select and Mask and refine the hair without blurring the face.", "A rough selection of the object", "Refine Edge Brush on the hair", "Decontaminate Colors and output to a mask")
            ]
          ),
          l("m-03", "Channels and luminosity masks", 15, 45,
            "When the object and background differ in brightness, channels are faster than any selection tool.",
            [
              lead("Channels store the color components as grayscale images. Often one of them — usually blue or red — has a clearer difference between object and background than the whole image. All you need to do is use it."),
              h("A channel is a record of light"),
              p("In the Channels panel you see Red, Green and Blue. Click each in turn and judge which one separates the object from its surroundings best. That is your starting material for the mask."),
              steps(
                "Choose the channel with the highest contrast and duplicate it.",
                "Boost contrast with Curves or Levels until the object is nearly black and white.",
                "Paint with black and white to clean areas that should be 100% hidden or visible.",
                "Ctrl/Cmd + click the channel, return to RGB and turn the selection into a mask."
              ),
              tip("Luminosity masks", "Save a luminosity mask as an action: three copies of the channel and Curves with different cutoffs. You get selective masks for lights, midtones and shadows that you can use in any project."),
              warn("Channels dislike JPEG-compressed files. Sharp artifacts on edges become part of the mask. Work on TIFF or PSD."),
              keys(["Ctrl/Cmd + click a channel", "Select channel"], ["Ctrl/Cmd + 1/2/3", "RGB channels"], ["Ctrl/Cmd + ~", "Back to RGB"], ["Ctrl/Cmd + Shift + Alt + E", "Stamp copy"]),
              exercise("Mask from a channel", "Cut out an object with a uniform background using only a channel and Curves.", "The channel with the highest contrast", "Curves to clean white and black", "Layer mask from the finished selection")
            ]
          ),
          l("m-04", "Pen tool and vector masks", 14, 45,
            "Where geometry matters — products, architecture, UI — paths beat pixels hands down.",
            [
              lead("The Pen tool is hated only because people try to use it like a brush. It is a tool for drawing Bézier curves, not for painting. Two clicks and a drag — the rest is patience."),
              h("Anchors and handles"),
              p("An anchor is a point on the curve. A handle is the tangent that tells how the curve passes through it. A short handle means a sharp turn, a long one a gentle arc. Alt while dragging breaks symmetry."),
              steps(
                "Choose the Pen (P) and Path mode in the tool options.",
                "Click anchors along the object edge, dragging where the edge bends.",
                "Close the path by clicking the first anchor.",
                "Right-click → Make Selection with Feather 0.5 px, or use the path directly as a vector mask."
              ),
              tip("A vector mask is infinitely sharp", "Attach the path to the layer as a Vector Mask. You can scale it without losing quality and edit the anchors at any time."),
              warn("Do not use Magic Wand on a product with a smooth background. The edge will be ragged and fixing it will take longer than drawing the path."),
              keys(["P", "Pen"], ["Alt + drag a handle", "Break symmetry"], ["Ctrl/Cmd + Enter", "Path → selection"], ["Shift + click", "Add anchor"]),
              exercise("A vector mask for a product", "Cut out an item with clear edges using the path alone.", "A closed, smooth path", "Vector mask on the layer", "A careful shadow without a dirty edge")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: masks and selections",
      questions: [
        {
          q: "What does a black pixel on a layer mask mean?",
          options: ["Full visibility", "Complete concealment", "50% transparency", "Mask error"],
          answer: 1,
          explain: "Black hides, white shows. Gray gives partial transparency, which is why gradients on a mask create soft transitions."
        },
        {
          q: "Which output from Select and Mask is best?",
          options: ["Selection", "New Layer", "New Layer with Layer Mask", "Quick Mask"],
          answer: 2,
          explain: "Output to a layer mask preserves the ability to edit the edge later. Baking into pixels takes that away."
        },
        {
          q: "Why use Decontaminate Colors?",
          options: ["To sharpen the image", "To remove background color from semi-transparent pixels", "To increase mask resolution", "To change the color profile"],
          answer: 1,
          explain: "Semi-transparent pixels on the edge often carry the old background color. Decontaminate Colors neutralizes this effect and cleans the outline."
        },
        {
          q: "How is a vector mask different from a pixel mask?",
          options: ["It is always black and white", "It scales without losing quality", "It cannot be hidden", "It works only on text"],
          answer: 1,
          explain: "A vector mask is based on a path, so it stays sharp at any zoom. A pixel mask depends on the file resolution."
        }
      ]
    }
  });

  c({
    id: "retusz",
    path: "photoshop",
    title: "Portrait retouching",
    subtitle: "Skin, light and color — retouching that looks like good photography, not a filter.",
    description: "The most important skill in commercial retouching: keep the character of the face while removing only what distracts. We work on skin, eyes, hair and color with full control over every pixel.",
    level: "Intermediate",
    hours: 4.5,
    palette: ["#ffb37a", "#ff8181"],
    motif: "brush",
    outcomes: [
      "You build a retouching workflow from RAW to export.",
      "You clean skin without the plastic look.",
      "You sculpt light with the Dodge & Burn technique.",
      "You even out skin color and enhance eyes without excess."
    ],
    modules: [
      {
        title: "Retouching fundamentals",
        lessons: [
          l("r-01", "Retouching that does not look retouched", 12, 45,
            "The principles that separate a retoucher from someone using a Beauty filter.",
            [
              lead("Good retouching is not about removing everything. It is about deciding what to keep. Freckles, wrinkles and small asymmetries are part of a face — removing them all creates a mask, not a portrait."),
              h("RAW first, Photoshop second"),
              p("About 70% of portrait work can be done in Camera Raw: exposure, white balance, highlight recovery, noise reduction, gentle smoothing. Photoshop receives a file that is already well exposed and does not need rescuing."),
              steps(
                "Open the RAW in Camera Raw and set exposure and white balance.",
                "Recover highlights and open shadows — without excess, build contrast later.",
                "Apply the Adobe Color profile or your own, and only then move into Photoshop.",
                "Work in 16 bits and keep the source layer as a Smart Object."
              ),
              tip("The one-retouch principle", "After each stage, step back and judge whether the face still looks human. If not — undo and start again with less strength."),
              warn("Do not smooth skin with Gaussian Blur across the whole face. You will lose micro-texture and structure, and the face turns into plastic. Work locally."),
              keys(["Ctrl/Cmd + Shift + A", "Camera Raw"], ["Ctrl/Cmd + Shift + N", "New layer"], ["Alt + click the mask", "Preview"], ["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"]),
              exercise("Analysis before retouching", "Before changing anything, list three things to improve and three to preserve in the photo.", "A written analysis", "The unretouched RAW version", "A list of areas to work on")
            ]
          ),
          l("r-02", "Skin, texture and frequency separation", 16, 50,
            "The most famous retouching technique — and the one most often used badly.",
            [
              lead("Frequency separation divides the image into two layers: color and texture. That lets you smooth uneven color without touching skin pores. Sounds like magic, but it takes discipline because it is easy to overdo."),
              h("Two frequencies"),
              p("Low frequency is the blurred color. High frequency is detail — pores, fine hair, wrinkles. You smooth only the low layer, while high stays untouched. If you touch high, the skin loses structure."),
              steps(
                "Duplicate the base layer twice. Name the lower one “Low”, the upper one “High”.",
                "Apply Gaussian Blur to the Low layer (usually 4–8 px at 24 MP).",
                "On the High layer: Image → Apply Image, Source = Low, Blending = Subtract, Scale 2, Offset 128.",
                "Set High to Linear Light and paint on Low with the Mixer Brush or Healing.",
                "If needed, add 1–2% noise to Low so it is not too smooth."
              ),
              tip("8-bit vs 16-bit", "Frequency separation is more accurate in 16 bits, but it is still a destructive operation. Duplicate the whole group and hide the original — always have a plan B."),
              warn("Healing Brush on the High layer copies texture from elsewhere. It can look unnatural if you repeat the same fragment. Vary the source and brush size."),
              keys(["J", "Healing Brush"], ["S", "Clone Stamp"], ["Alt + click", "Sample source"], ["[ / ]", "Brush size"]),
              exercise("Skin without plastic", "Perform frequency separation and smooth only the color, leaving pores intact.", "Two layers: Low and High", "Smoothed color without losing texture", "Photo at 100% — no plastic look")
            ]
          ),
          l("r-03", "Dodge & Burn", 15, 50,
            "You paint light separately from color. It is the most controllable retouching technique.",
            [
              lead("Dodge & Burn means brightening and darkening selected fragments, like in a photographic darkroom. In Photoshop we do it on a 50% gray layer in Soft Light mode — without touching the original pixels."),
              h("The light layer"),
              p("A new layer filled with 50% gray in Soft Light mode works like a neutral filter. A white brush brightens, a black brush darkens, and the layer does not change the image until you paint on it. You can undo every move."),
              steps(
                "Create a layer and fill it with 50% gray.",
                "Set the mode to Soft Light (or Overlay for a stronger effect).",
                "Paint with a white brush at low Flow (2–5%) where light should hit.",
                "Use black to build shadow under the cheekbone, in eye sockets and at the hairline.",
                "Work at 100% zoom and switch the layer off now and then to judge the effect."
              ),
              tip("Three layers instead of one", "Split the work into “Dodge”, “Burn” and “Correction”. It is easier to control strength and disable individual parts. You can also use two layers with different opacity."),
              warn("Too much Dodge burns the skin and kills texture. Ten gentle passes are better than one strong move. Flow 3% is usually the maximum."),
              keys(["O", "Dodge"], ["Shift + O", "Burn"], ["Alt + click the layer", "Isolate"], ["Ctrl/Cmd + Shift + N", "New layer"]),
              exercise("Sculpting with light", "Model the face using only a 50% gray layer. Do not use filters.", "Soft Light layer", "At least three passes of light", "Before/after comparison at 100%")
            ]
          ),
          l("r-04", "Eyes, lips and skin color", 15, 50,
            "The details that decide whether a portrait “lives”.",
            [
              lead("Eyes draw the gaze, lips give expression, and skin color ties it all together. Three micro-areas where you can ruin or save an entire retouch."),
              h("Eyes without the doll effect"),
              p("Brighten the whites gently, but not to pure white. Enhance the iris locally while keeping its natural color. The most important part is the catchlight — a small, sharp highlight gives the eye depth."),
              h("Skin color"),
              p("Skin is not one color. It has cool shadows, warm lights and transitions. Instead of shifting Hue globally, use a mask and a Color Balance or Selective Color layer limited to the face area."),
              list(
                "Eyes: a Curve with a mask, gentle brightening of the whites and a stronger catchlight.",
                "Lips: saturation only in the reds, without shifting the hue of the whole photo.",
                "Skin: even out reds and oranges in Hue/Saturation with a mask.",
                "Hair: selectively brighten strands, not the whole haircut."
              ),
              tip("Check on skin and in grayscale", "Turn color off (Ctrl/Cmd + Y) to judge brightness relationships. Then go back to color and check whether the skin tone is consistent across the face."),
              keys(["Ctrl/Cmd + U", "Hue/Saturation"], ["Ctrl/Cmd + B", "Color Balance"], ["Ctrl/Cmd + L", "Levels"], ["Ctrl/Cmd + Y", "CMYK preview"]),
              exercise("Portrait micro-retouch", "Improve eyes, lips and skin color without changing the shape of the face.", "Eyes with the catchlight preserved", "Lips without exaggerated saturation", "Consistent skin color across the face")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: portrait retouching",
      questions: [
        {
          q: "What is frequency separation based on?",
          options: ["Splitting the image into color and texture", "Increasing resolution", "Converting to CMYK", "Removing the background"],
          answer: 0,
          explain: "Low frequency is color and soft transitions, high frequency is detail. You smooth color while leaving pores and skin structure."
        },
        {
          q: "Which blend mode is used for a Dodge & Burn layer?",
          options: ["Multiply", "Screen", "Soft Light", "Color Dodge"],
          answer: 2,
          explain: "A 50% gray layer in Soft Light is neutral until you paint it with white or black. That gives full control over light."
        },
        {
          q: "Why use Decontaminate Colors in Select and Mask?",
          options: ["To sharpen edges", "To remove background color from semi-transparent pixels", "To increase contrast", "To save the mask"],
          answer: 1,
          explain: "Edges after cutout often carry the old background color. Decontaminate Colors neutralizes those pixels and cleans the outline."
        },
        {
          q: "What Flow percentage is safe for gentle Dodge & Burn?",
          options: ["2–5%", "20–30%", "50%", "100%"],
          answer: 0,
          explain: "Low Flow lets you build light gradually. High values burn the skin and destroy texture."
        }
      ]
    }
  });

  c({
    id: "fotomontaz",
    path: "photoshop",
    title: "Photomontage and composition",
    subtitle: "Build one believable scene from several photos — from plan to final grading.",
    description: "Photomontage is not cutting and pasting. It is directing light, perspective and atmosphere. You will learn to plan composition before opening Photoshop and to integrate elements so nobody notices the seam.",
    level: "Intermediate",
    hours: 4,
    palette: ["#9a7bff", "#ffb37a"],
    motif: "grid",
    outcomes: [
      "You plan a composition with a clear focal point.",
      "You match light, shadow and perspective across multiple photos.",
      "You integrate elements with color, atmosphere and grain.",
      "You carry out a full photomontage project from brief to export."
    ],
    modules: [
      {
        title: "Plan and light",
        lessons: [
          l("k-01", "Composition before Photoshop", 11, 45,
            "The best photomontage starts on paper, not in layers.",
            [
              lead("If the scene does not work as a sketch, it will not work as a photomontage. Photoshop will not fix a bad focal point, an accidental crop or a lack of hierarchy. Plan first, pixels later."),
              h("The focal point"),
              p("Every scene needs one place the eye enters first. Everything else should support it, not compete. In photomontage that is usually the character or the light source — not both at once."),
              list(
                "The rule of thirds is a starting point, not a religion. Balance of masses matters more.",
                "Dark areas pull the gaze. Use them to lead the eye to the center.",
                "Diagonal lines build dynamics; the horizon divides the scene into two stories.",
                "Leave “breathing room” around the main object — crowding kills readability."
              ),
              tip("Thumbnail before everything", "Make 5–10 thumbnails at 5 × 5 cm. If the scene works at that size, it will work everywhere. It is the cheapest composition test."),
              warn("Do not start by searching for photos. First decide what should be in the scene, then look for material that realizes it."),
              keys(["Ctrl/Cmd + N", "New document"], ["C", "Crop"], ["R", "Rotate View"], ["Ctrl/Cmd + R", "Rulers"]),
              exercise("Five frames", "Draw five versions of the same scene as thumbnails. Pick one and justify the choice.", "Five different frames", "A marked focal point", "A short justification")
            ]
          ),
          l("k-02", "Light, shadow and perspective", 14, 50,
            "Elements from different photos must believe they were in the same place.",
            [
              lead("The most common photomontage mistake: every photo has its own light. Sun from the left on one object, from the right on another, different shadows, different temperature. The viewer does not know why, but feels something is off."),
              h("One light direction"),
              p("Choose the light direction and height for the whole scene and write it down. Only then match each element: brighten sides facing away from light, darken sides facing it, add a contact shadow where it touches the ground."),
              steps(
                "Set the light direction and mark it on the sketch with an arrow.",
                "For each element check where the light comes from in its original photo.",
                "Rotate or mirror the element if the light is contradictory — or reject that photo.",
                "Add a contact shadow and a cast shadow consistent with the light direction.",
                "Check a black-and-white version — light contradictions show best in grayscale."
              ),
              tip("Contact shadows work miracles", "A thin dark line under feet or an object “glues” it to the ground. Without it the object always looks cut out and pasted."),
              warn("Do not use one global shadow for all elements. Perspective and distance change shadow length and softness."),
              keys(["Shift + F6", "Feather"], ["Ctrl/Cmd + T", "Transform"], ["Alt + drag", "Duplicate"], ["Ctrl/Cmd + Alt + G", "Create clipping mask"]),
              exercise("One direction", "Combine three photos so they all share consistent light.", "A marked light direction", "Contact shadows", "A grayscale check")
            ]
          ),
          l("k-03", "Integration with color and atmosphere", 15, 50,
            "The last 20% of work decides whether the scene looks like one photograph.",
            [
              lead("Even perfectly cut elements will not fit if each has a different temperature, contrast and grain. Integration is the process of bringing all layers into a shared world."),
              h("Four layers of integration"),
              list(
                "Color — shared grading at the top of the stack, limited by masks.",
                "Atmosphere — fog, smoke, volumetric light passing through the whole scene.",
                "Grain — one grain at the end unifies different sources.",
                "Depth — blurring the background, reducing contrast and saturation in the distance."
              ),
              steps(
                "Add a Color Lookup or Gradient Map layer on top and set it to 20–40%.",
                "Add fog: new layer, light color, soft brush, Screen blend mode, low opacity.",
                "Apply Camera Raw Filter to the whole group: grain 2–4%, gentle split toning.",
                "Check the scene at a small size and in grayscale."
              ),
              tip("Grading at the end, but never by accident", "Choose one mood — warm sunset, cool morning, dark evening — and build it consistently. Different colors in different parts of the scene are the most common reason something looks “fake”."),
              warn("Do not add grain before retouching. Grain is a finishing layer. Add it earlier and every later correction will amplify it and the image becomes noisy."),
              keys(["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Ctrl/Cmd + Shift + A", "Camera Raw Filter"], ["Ctrl/Cmd + Alt + G", "Clipping Mask"], ["Ctrl/Cmd + Y", "Grayscale"]),
              exercise("Unified look", "Combine three photos and make them look like one.", "Shared grading", "Fog or volumetric light", "Grain at the end")
            ]
          ),
          l("k-04", "Case study: city above the clouds", 18, 55,
            "A full project step by step — from brief and moodboard to export.",
            [
              lead("Brief: “A city floating above a sea of clouds, just before a storm”. Goal: a poster for a fictional ambient music festival. Format 2:3, vertical, lots of space for typography at the top."),
              h("Preparation"),
              p("We collect: an aerial city photo, storm clouds, a cliff fragment, fog texture and grain. Check each photo for light direction and perspective. Reject anything that cannot be reconciled."),
              steps(
                "Compose the background: sky and clouds as the base, horizon at 1/3 height.",
                "Cut out the city and seat it on the clouds, adding a contact shadow and fog at its base.",
                "Add a second plane: cliffs on the sides, slightly blurred and desaturated.",
                "Build the light: warm reflection from the sun side, cool shadows on the opposite.",
                "Add atmosphere: bands of fog passing in front of and behind the city.",
                "Grading: cool blues, a warm sun accent, grain 3%.",
                "Keep the upper part of the frame calm for typography."
              ),
              tip("Work in groups", "City, clouds, atmosphere, corrections — each group separately. When the client asks for “more drama”, you turn off one group and see exactly what causes the effect."),
              warn("Do not overdo detail. A poster viewed from 2 meters does not need sharp windows in every building. Silhouette and mood matter most."),
              keys(["Ctrl/Cmd + G", "Group"], ["Ctrl/Cmd + '", "Grid"], ["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Ctrl/Cmd + Alt + S", "Save a Copy"]),
              exercise("Your own poster version", "Build the scene from the brief using your own photos.", "Composition with space for typography", "Consistent light and atmosphere", "Export 2:3 at 300 ppi")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: photomontage",
      questions: [
        {
          q: "What matters most when combining photos into one scene?",
          options: ["The same resolution", "Consistent light direction", "The same camera", "The same number of layers"],
          answer: 1,
          explain: "Light matters most. Even a perfectly cut object will look foreign if light falls from a different direction than in the rest of the scene."
        },
        {
          q: "What is a contact shadow for?",
          options: ["Brightening the image", "“Gluing” an object to the ground", "Removing the background", "Changing perspective"],
          answer: 1,
          explain: "A contact shadow is a dark line where the object meets the ground. Without it the object looks like a sticker."
        },
        {
          q: "When do you add grain to a photomontage?",
          options: ["At the beginning", "After cutout", "At the end, after grading", "Before retouching"],
          answer: 2,
          explain: "Grain is a finishing layer. Added earlier it gets amplified by later corrections and makes the image noisy."
        },
        {
          q: "What does reducing contrast and saturation in the distance give?",
          options: ["An HDR effect", "Depth and atmospheric perspective", "Sharpening", "A format change"],
          answer: 1,
          explain: "Atmospheric perspective means distant objects are lighter, less contrasty and less saturated. It is a natural mechanism of depth."
        }
      ]
    }
  });

  c({
    id: "kolor",
    path: "photoshop",
    title: "Color and color grading",
    subtitle: "From technical correctness to deliberate mood. Color as a storytelling tool.",
    description: "You will learn to read a histogram, build curves and make color decisions that strengthen the story. A course for people who want to stop using random presets.",
    level: "Advanced",
    hours: 4,
    palette: ["#ffb37a", "#5b7cfa"],
    motif: "rings",
    outcomes: [
      "You understand color relationships and temperature in practice.",
      "You build your own tonal curves and profiles.",
      "You use Camera Raw as the command center for correction.",
      "You create a coherent look for an entire photo series."
    ],
    modules: [
      {
        title: "The language of color",
        lessons: [
          l("c-01", "Color that tells a story", 12, 50,
            "Color theory without the academic intro — only what translates into decisions in the file.",
            [
              lead("Color is not decoration. It is information: it says where the light is, what time of day it is, how the character feels. Before moving a slider, you need to know what story you want to tell."),
              h("Three dimensions of color"),
              p("Hue is the shade, saturation is the intensity, lightness is the brightness. Many people confuse saturation with brightness — that is why photos turn “sour” instead of vivid. Change brightness to build form; saturation is a spice."),
              list(
                "Warm colors push forward, cool colors recede into depth.",
                "Complementary contrasts attract the eye — use them as accents.",
                "Analogous palettes build harmony but can be boring without an accent.",
                "Skin always has some temperature — do not treat it like an ordinary color."
              ),
              tip("A palette from nature", "Before grading, pull 5 colors from a reference photo and save them as swatches. It is the fastest way to get a coherent look without copying a preset."),
              warn("Do not raise saturation globally to “liven up” a photo. Usually the problem is flat contrast, not a lack of color."),
              demo("color"),
              keys(["Ctrl/Cmd + U", "Hue/Saturation"], ["Ctrl/Cmd + B", "Color Balance"], ["Ctrl/Cmd + M", "Curves"], ["Ctrl/Cmd + L", "Levels"]),
              exercise("Palette analysis", "Pick three photos with different moods and write down their palettes.", "Five colors per photo", "A named mood", "A conclusion: what builds the atmosphere")
            ]
          ),
          l("c-02", "Curves — tonal precision", 15, 55,
            "The most powerful color tool in Photoshop. Learn to read it, not guess it.",
            [
              lead("Curves combines levels, contrast and color balance. Most people drag the middle and hope for a miracle. In fact every point on the curve matters — from black to highlights."),
              h("Anatomy of a curve"),
              p("The horizontal axis is input values, the vertical axis output. The point at bottom left is shadows, top right highlights. Lifting the left point brightens black, lowering the right point clips white. The middle point changes midtone brightness."),
              steps(
                "Add a Curves layer. Start with anchor points at 1/4 and 3/4 of the range.",
                "Build contrast with an S-curve: slight shadow darkening, gentle highlight brightening.",
                "Switch to Red, Green and Blue channels — separate curves are split toning.",
                "Limit the correction with a mask if it only affects part of the scene.",
                "Check the histogram — avoid clipping highlights and blacks."
              ),
              tip("Neutral point", "In Curves you can click a sampler and find a spot that should be neutral. It is the fastest way to remove a color cast."),
              warn("Do not lift blacks above 20–25% in photos that should look natural. The “matte” look is fashionable, but it is easy to overdo and lose depth."),
              demo("levels"),
              keys(["Ctrl/Cmd + M", "Curves"], ["Alt + click Auto", "Auto options"], ["Shift + click", "Add point on curve"], ["Ctrl/Cmd + click", "Sample point on image"]),
              exercise("S-curve", "Build photo contrast with a curve alone, without Levels or Brightness.", "An S-curve in RGB", "Separate correction of shadows and highlights", "No clipped highlights")
            ]
          ),
          l("c-03", "Camera Raw as command center", 14, 50,
            "Why most corrections should happen outside the main Photoshop window.",
            [
              lead("Camera Raw is not just a RAW plugin. It is a full-featured correction environment that also works on JPEGs and layers. That lets you return to every decision without losing quality."),
              h("The panel that does the most"),
              p("Exposure, Contrast, Highlights, Shadows, Whites, Blacks — six sliders responsible for 80% of how the photo looks. Learn their order: exposure first, then detail recovery, finally contrast and color."),
              list(
                "Profile — the starting point for the whole look. Adobe Color, Neutral, Flat.",
                "Texture and Clarity — local contrast; do not use both at once.",
                "Dehaze — can rescue haze, but easy to overdo.",
                "Color Mixer — precise changes to individual colors.",
                "Grain and Vignette — finishing, not rescue."
              ),
              tip("Smart Filter on a layer", "Apply Camera Raw as a Smart Filter on a Smart Object. You return to all sliders a week later and change decisions without losing quality."),
              warn("Dehaze is not a magic button. It boosts contrast and saturation in a way that quickly becomes unnatural. Use it with a mask and in small doses."),
              keys(["Ctrl/Cmd + Shift + A", "Camera Raw"], ["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Ctrl/Cmd + J", "Duplicate"], ["Ctrl/Cmd + 0", "Fit"]),
              exercise("One file, three moods", "Make three versions from the same RAW: neutral, warm and cool.", "Three saved versions", "Consistent exposure", "Notes on the differences")
            ]
          ),
          l("c-04", "Look development", 15, 55,
            "From correctness to style: how to build a repeatable look the client recognizes.",
            [
              lead("Look development is the process of designing an appearance, not clicking through presets. First you decide how the viewer should feel, then you pick the tools. The result must be repeatable across a series."),
              h("A recipe for a look"),
              steps(
                "Define the mood in one sentence: “cool, cinematic, slightly faded”.",
                "Choose a palette: two dominant colors and one accent.",
                "Build the base correction: exposure, contrast, white balance.",
                "Add split toning: cool shadows, warm highlights (or the reverse).",
                "Add finishing: grain, vignette, subtle chromatic aberration.",
                "Save everything as a preset or layer group and test it on three different photos."
              ),
              tip("Test on edge cases", "A preset that works on one photo often ruins others. Test it on a portrait, a landscape and a night shot. Only then is it ready."),
              warn("Do not sell the client a “preset”. You sell a coherent visual direction. A preset is only a tool, not the product."),
              keys(["Ctrl/Cmd + Shift + S", "Save As"], ["Ctrl/Cmd + Alt + Shift + E", "Stamp copy"], ["Ctrl/Cmd + Alt + S", "Save a Copy"], ["Alt + click the layer", "Isolate"]),
              exercise("Build your own look", "Create a correction group and test it on three different photos.", "A named look", "Three tests", "A saved layer group")
            ]
          )
        ]
      }
    ],
    quiz: {
      title: "Quiz: color and grading",
      questions: [
        {
          q: "What does the middle point on an RGB curve do?",
          options: ["Changes midtone brightness", "Clips white", "Changes only red", "Does nothing"],
          answer: 0,
          explain: "The middle of the curve corresponds to midtones. A gentle lift or drop changes image brightness without touching the extremes."
        },
        {
          q: "Which Camera Raw parameter boosts local contrast the most?",
          options: ["Exposure", "Clarity", "Saturation", "Vignette"],
          answer: 1,
          explain: "Clarity strengthens local contrast in midtones. Texture works more subtly on detail; do not combine both at maximum."
        },
        {
          q: "What is split toning for?",
          options: ["Sharpening", "Giving different tints to shadows and highlights", "Noise removal", "Cropping"],
          answer: 1,
          explain: "Split toning lets you tint shadows and highlights independently, which builds a cinematic mood and color cohesion."
        },
        {
          q: "Why should you not raise saturation globally?",
          options: ["It increases file size", "It can create “sour” colors and destroy naturalness", "It changes the color profile", "It disables masks"],
          answer: 1,
          explain: "Global saturation also boosts colors that should stay neutral. Better to work selectively and build tonal contrast."
        }
      ]
    }
  });
})();
