import { config, fields, collection, singleton } from "@keystatic/core";

// The forms in the editor at localhost:3000/keystatic.
// Renaming or removing a field here also means updating the files in content/ and lib/.

// An image upload for a project page.
const photo = (label: string) =>
  fields.image({
    label,
    description: "Compress to under about 500 KB before uploading.",
    directory: "public/images/projects",
    publicPath: "/images/projects/",
  });

// Text fields drawn by the RichText component.
const richHint = "Blank line = new paragraph. **words** = bold. [words](https://address) = link.";

// The shape of the gray box shown until an image is uploaded.
const shape = () =>
  fields.select({
    label: "Shape",
    options: [
      { label: "Tall (3:4)", value: "3 / 4" },
      { label: "Square (1:1)", value: "1 / 1" },
      { label: "Landscape (4:3)", value: "4 / 3" },
      { label: "Wide (3:2)", value: "3 / 2" },
      { label: "Widescreen (16:9)", value: "16 / 9" },
    ],
    defaultValue: "4 / 3",
  });

// A list of captioned images, used for campaign pages.
const tiles = (label: string) =>
  fields.array(
    fields.object({
      name: fields.text({ label: "Name" }),
      caption: fields.text({ label: "Caption" }),
      ratio: shape(),
      image: photo("Image"),
      alt: fields.text({ label: "Image description", description: "For screen readers." }),
    }),
    { label, itemLabel: (props) => props.fields.name.value || "Tile" },
  );

export default config({
  // Saves to files on this computer. Commit and push to update the live site.
  storage: { kind: "local" },

  // One form each: single pages and settings.
  singletons: {
    creativePage: singleton({
      label: "Creative page",
      path: "content/creative-page",
      schema: {
        intro: fields.text({
          label: "Intro paragraph",
          multiline: true,
          description: "Shown under the page title. Only use numbers you can stand behind.",
        }),
      },
    }),
    aboutPage: singleton({
      label: "About page",
      path: "content/about-page",
      schema: {
        lead: fields.text({
          label: "Lead line",
          multiline: true,
          description: "The large sentence at the top of the page.",
        }),
        body: fields.text({
          label: "Paragraph",
          multiline: true,
          description: "Leave a blank line between paragraphs.",
        }),
        tools: fields.text({
          label: "Tools line",
          description: "A comma-separated list shown at the bottom.",
        }),
        portrait: fields.image({
          label: "Portrait",
          description: "A photo of you or you working. Compress to under about 500 KB.",
          directory: "public/images/about",
          publicPath: "/images/about/",
        }),
        portraitAlt: fields.text({
          label: "Portrait description",
          description: "Describe the photo for screen readers.",
        }),
      },
    }),
    siteSettings: singleton({
      label: "Site settings",
      path: "content/site-settings",
      schema: {
        name: fields.text({ label: "Your name", description: "Shown in the footer." }),
        email: fields.text({ label: "Email", description: "Used for the contact button and email links." }),
        linkedin: fields.url({
          label: "LinkedIn URL",
          description: "Leave empty to hide the LinkedIn link.",
        }),
        location: fields.text({ label: "Location", description: "e.g. New York" }),
        resume: fields.file({
          label: "Resume (PDF)",
          description: "Leave empty to hide every Resume link. Upload the corrected version.",
          directory: "public/files",
          publicPath: "/files/",
        }),
      },
    }),
    homePage: singleton({
      label: "Home page hero",
      path: "content/home-page",
      schema: {
        eyebrow: fields.text({
          label: "Small line above the headline",
          description: "e.g. Designer + front-end developer · New York",
        }),
        headline: fields.text({
          label: "Headline",
          description: "The large text at the top of the page.",
        }),
        highlight: fields.text({
          label: "Highlighted word",
          description:
            "Part of the headline to show in red. It must be spelled exactly as it appears in the headline. Leave empty for no highlight.",
        }),
        subline: fields.text({
          label: "Text under the headline",
          multiline: true,
        }),
        primaryLabel: fields.text({ label: "Main button label", description: "Links to the Work page." }),
        secondaryLabel: fields.text({ label: "Second button label", description: "Links to the Contact page." }),
      },
    }),
  },

  // Lists you can add to: creative pieces and projects.
  collections: {
    creative: collection({
      label: "Creative items",
      slugField: "title",
      path: "content/creative/*",
      schema: {
        title: fields.slug({
          name: { label: "Name", description: "Shown under the tile, e.g. the campaign name." },
        }),
        group: fields.select({
          label: "Type",
          options: [
            { label: "Email", value: "email" },
            { label: "Video ad", value: "video" },
            { label: "Site hero", value: "hero" },
            { label: "Functional graphic (large feature)", value: "graphic" },
          ],
          defaultValue: "email",
        }),
        meta: fields.text({
          label: "Small line under the name",
          description: "e.g. Email, Klaviyo or Video ad, 12 seconds, captioned",
        }),
        ratio: fields.select({
          label: "Placeholder shape",
          description: "Only used while there is no image or video. Uploaded images show at their natural shape.",
          options: [
            { label: "Tall (3:4)", value: "3 / 4" },
            { label: "Vertical video (9:16)", value: "9 / 16" },
            { label: "Square (1:1)", value: "1 / 1" },
            { label: "Landscape (4:3)", value: "4 / 3" },
            { label: "Widescreen (16:9)", value: "16 / 9" },
          ],
          defaultValue: "3 / 4",
        }),
        image: fields.image({
          label: "Image",
          description: "Emails, heroes, and graphics. Compress to under about 500 KB.",
          directory: "public/images/creative",
          publicPath: "/images/creative/",
        }),
        alt: fields.text({
          label: "Image or video description",
          multiline: true,
          description:
            "Image: describe what it shows. Video: describe what happens and include the words on screen. It appears under the player.",
        }),
        video: fields.file({
          label: "Video (MP4)",
          description: "Short clips only, ideally under 5 MB.",
          directory: "public/videos",
          publicPath: "/videos/",
        }),
        poster: fields.image({
          label: "Video poster image",
          description: "A still shown before the video plays.",
          directory: "public/images/creative",
          publicPath: "/images/creative/",
        }),
        captions: fields.file({
          label: "Captions file (.vtt)",
          description: "Captions for the video.",
          directory: "public/videos",
          publicPath: "/videos/",
        }),
        note: fields.text({
          label: "Longer text",
          multiline: true,
          description: "Used for functional graphics, such as the sizing chart.",
        }),
        published: fields.checkbox({ label: "Published", defaultValue: true }),
        sortOrder: fields.integer({
          label: "Sort order",
          description: "Lower numbers come first within a type.",
        }),
      },
    }),
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      schema: {
        // ---- Cards (Home, Work, Creative) ----
        title: fields.slug({ name: { label: "Title" } }),
        byline: fields.text({
          label: "Byline",
          description: "Company and role, e.g. Davek Accessories · Design + development",
        }),
        summary: fields.text({
          label: "Summary",
          multiline: true,
          description: "One or two sentences shown on the cards.",
        }),
        category: fields.select({
          label: "Section",
          description: "Campaigns use the campaign page layout. Everything else uses the case study layout.",
          options: [
            { label: "Product and web design", value: "design" },
            { label: "Campaigns", value: "campaigns" },
            { label: "Systems", value: "systems" },
          ],
          defaultValue: "design",
        }),
        disciplines: fields.multiselect({
          label: "Filter tags",
          options: [
            { label: "Design", value: "Design" },
            { label: "Development", value: "Development" },
            { label: "Systems", value: "Systems" },
            { label: "Campaigns", value: "Campaigns" },
          ],
          defaultValue: [],
        }),
        published: fields.checkbox({
          label: "Published",
          description: "Unchecked projects stay hidden from the website.",
          defaultValue: false,
        }),
        wide: fields.checkbox({
          label: "Large feature card",
          description: "Shows the project as the big card at the top of its section.",
          defaultValue: false,
        }),
        homeOrder: fields.integer({
          label: "Home page position",
          description: "1, 2, or 3 to feature it on the Home page. Leave empty to leave it off.",
        }),
        sortOrder: fields.integer({
          label: "Sort order",
          description: "Lower numbers come first within a section.",
        }),
        thumbnail: photo("Thumbnail"),
        thumbnailAlt: fields.text({
          label: "Thumbnail description",
          description: "Describes the picture when the project is shared on social media.",
        }),

        // ---- Page header (both layouts) ----
        role: fields.text({ label: "Page · Role" }),
        company: fields.text({ label: "Page · Company or organization" }),
        timeline: fields.text({ label: "Page · Timeline" }),
        tools: fields.text({ label: "Page · Tools (case studies) or formats (campaigns)" }),
        heroImage: photo("Page · Hero image"),
        heroAlt: fields.text({ label: "Page · Hero image description" }),

        // ---- Brief (both layouts) ----
        briefText: fields.text({
          label: "Page · The brief",
          multiline: true,
          description:
            "Leave a blank line between paragraphs. The project page appears only when this is filled in.",
        }),
        constraint: fields.text({ label: "Page · Constraint (optional)", multiline: true }),

        // ---- Case study layout ----
        problemTitle: fields.text({
          label: "Case study · Background: heading",
          description: "Optional section after the brief. It shows only when the intro, table, or text is filled in.",
        }),
        problemIntro: fields.text({ label: "Case study · Background: intro", multiline: true, description: richHint }),
        problemHeadings: fields.object(
          {
            first: fields.text({ label: "Column 1 heading" }),
            second: fields.text({ label: "Column 2 heading" }),
            third: fields.text({ label: "Column 3 heading" }),
          },
          { label: "Case study · Background: table headings" },
        ),
        problemRows: fields.array(
          fields.object({
            first: fields.text({ label: "Column 1" }),
            second: fields.text({ label: "Column 2", multiline: true }),
            third: fields.text({ label: "Column 3", multiline: true }),
          }),
          { label: "Case study · Background: table rows", itemLabel: (p) => p.fields.first.value || "Row" },
        ),
        problemText: fields.text({
          label: "Case study · Background: text under the table",
          multiline: true,
          description: richHint,
        }),
        processTitle: fields.text({
          label: "Case study · Options heading",
          description: "Leave empty for “Process: options explored”.",
        }),
        processIntro: fields.text({ label: "Case study · Options intro", multiline: true }),
        options: fields.array(
          fields.object({
            label: fields.text({ label: "Label", description: "e.g. A, B, C" }),
            name: fields.text({ label: "Short name (optional)", description: "e.g. Price first" }),
            note: fields.text({ label: "One line on the idea and the tradeoff", multiline: true }),
            chosen: fields.checkbox({ label: "Chosen", defaultValue: false }),
            image: photo("Image"),
            imageAlt: fields.text({ label: "Image description", description: "For screen readers." }),
          }),
          { label: "Case study · Options explored", itemLabel: (p) => `Option ${p.fields.label.value}` },
        ),
        afterReviewLabel: fields.text({
          label: "Case study · Lead-in for the closing line",
          description: "The bold words that start the line. Leave empty for “What changed after review”.",
        }),
        afterReview: fields.text({ label: "Case study · Closing line under the options", multiline: true }),
        decisions: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            body: fields.text({ label: "Text", multiline: true, description: richHint }),
            image: photo("Image"),
            imageAlt: fields.text({ label: "Image description" }),
            image2: photo("Second image (optional), e.g. the version you rejected"),
            image2Alt: fields.text({ label: "Second image description" }),
          }),
          { label: "Case study · Key decisions", itemLabel: (p) => p.fields.title.value || "Decision" },
        ),
        componentsTitle: fields.text({
          label: "Case study · Components heading",
          description: "Leave empty for “Components”.",
        }),
        componentsIntro: fields.text({ label: "Case study · Components intro", multiline: true }),
        components: fields.array(
          fields.object({
            label: fields.text({ label: "Label" }),
            caption: fields.text({ label: "Caption" }),
            image: photo("Image"),
            imageAlt: fields.text({ label: "Image description", description: "For screen readers." }),
          }),
          { label: "Case study · Components", itemLabel: (p) => p.fields.label.value || "Component" },
        ),
        shippedIntro: fields.text({ label: "Case study · Shipped vs. designed intro", multiline: true }),
        galleryTitle: fields.text({
          label: "Case study · The designs: heading",
          description: "Leave empty for “The designs”.",
        }),
        galleryIntro: fields.text({ label: "Case study · The designs: intro", multiline: true }),
        gallery: fields.array(
          fields.object({
            title: fields.text({ label: "Page name", description: "e.g. Homepage" }),
            caption: fields.text({ label: "What this page solves", multiline: true }),
            size: fields.select({
              label: "Size",
              options: [
                { label: "Third width", value: "third" },
                { label: "Half width", value: "half" },
                { label: "Full width", value: "full" },
              ],
              defaultValue: "half",
            }),
            image: photo("Image"),
            alt: fields.text({ label: "Image description", description: "For screen readers." }),
          }),
          {
            label: "Case study · The designs (curated gallery)",
            itemLabel: (p) => p.fields.title.value || "Page",
          },
        ),
        comparisons: fields.array(
          fields.object({
            label: fields.text({ label: "What is being compared", description: "e.g. Shop page" }),
            caption: fields.text({ label: "What matches and what changed", multiline: true }),
            designImage: photo("My design file"),
            designAlt: fields.text({ label: "Design file description" }),
            liveImage: photo("Live site today"),
            liveAlt: fields.text({ label: "Live site description" }),
          }),
          {
            label: "Case study · Shipped vs. designed: comparisons",
            itemLabel: (p) => p.fields.label.value || "Comparison",
          },
        ),
        designImage: photo("Case study · Shipped vs. designed: my design file"),
        liveImage: photo("Case study · Shipped vs. designed: live site"),
        checkTitle: fields.text({
          label: "Case study · Checking the work: heading",
          description: "Optional section before the outcome. It shows only when there is at least one check.",
        }),
        checkIntro: fields.text({ label: "Case study · Checking the work: intro", multiline: true, description: richHint }),
        checks: fields.array(
          fields.object({
            check: fields.text({ label: "What was checked" }),
            result: fields.select({
              label: "Result",
              options: [
                { label: "Holds up", value: "Holds up" },
                { label: "Needs work", value: "Needs work" },
              ],
              defaultValue: "Holds up",
            }),
            finding: fields.text({ label: "What you found", multiline: true }),
          }),
          { label: "Case study · Checking the work: checks", itemLabel: (p) => p.fields.check.value || "Check" },
        ),
        outcomeShipped: fields.text({ label: "Case study · What shipped", multiline: true, description: richHint }),
        outcomeDifferently: fields.text({
          label: "Case study · What I would do differently",
          multiline: true,
          description: richHint,
        }),

        // ---- Campaign layout ----
        groups: fields.array(
          fields.object({
            title: fields.text({ label: "Group title" }),
            columns: fields.select({
              label: "Layout",
              options: [
                { label: "Two tall plus one wide", value: "1fr 1fr 2fr" },
                { label: "Three equal", value: "1fr 1fr 1fr" },
                { label: "Two equal", value: "1fr 1fr" },
                { label: "One", value: "1fr" },
              ],
              defaultValue: "1fr 1fr 1fr",
            }),
            tiles: tiles("Tiles"),
          }),
          { label: "Campaign · The work, grouped by format", itemLabel: (p) => p.fields.title.value || "Group" },
        ),
        reflection: fields.text({ label: "Campaign · Reflection", multiline: true }),
      },
    }),
  },
});