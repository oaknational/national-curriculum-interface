import { fixtureSubject } from "./builders/subject";
import { fixtureSubSubject } from "./builders/subsubject";
import { fixtureStrand, StrandDef } from "./builders/strand";
import { fixtureSubStrand, SubStrandDef } from "./builders/subStrand";
import { fixtureContentDescriptor } from "./builders/contentDescriptor";
import { fixtureSubContentDescriptor } from "./builders/subContentDescriptor";
import { buildMockGlossary } from "./glossary";
import { phonemeDefs, phonicsSubStrandDefs } from "./phonics";

import {
  ContentDescriptor,
  KeyStage,
  Strand,
  SubContentDescriptor,
  Subject,
  SubStrand,
  SubSubject,
} from "@/schemas";

// ------------------------------------------------------------
// Synthetic display data, not a curriculum dataset. Subject names and routing
// keys are retained to exercise the interface; prose and examples are invented.
// Subjects
// ------------------------------------------------------------

const subjectData: Subject[] = [
  fixtureSubject({ slug: "art-and-design", name: "Art and design" }),
  fixtureSubject({ slug: "citizenship", name: "Citizenship" }),
  fixtureSubject({ slug: "computing", name: "Computing" }),
  fixtureSubject({
    slug: "design-and-technology",
    name: "Design and technology",
  }),
  fixtureSubject({ slug: "english", name: "English" }),
  fixtureSubject({ slug: "geography", name: "Geography" }),
  fixtureSubject({ slug: "history", name: "History" }),
  fixtureSubject({ slug: "languages", name: "Languages" }),
  fixtureSubject({ slug: "mathematics", name: "Mathematics" }),
  fixtureSubject({ slug: "music", name: "Music" }),
  fixtureSubject({ slug: "physical-education", name: "Physical education" }),
  fixtureSubject({
    slug: "relationships-sex-and-health-education",
    name: "Relationships, sex and health education",
  }),
  fixtureSubject({ slug: "the-sciences", name: "The sciences" }),
];

// ------------------------------------------------------------
// Sub-subjects
// Single sub-subject per subject unless noted:
//   The sciences: Biology, Physics, Chemistry
//   English: English, Drama
//   Design and technology: Design and technology, Cooking and nutrition
// ------------------------------------------------------------

const subSubjectData: SubSubject[] = [
  // Art and design
  fixtureSubSubject(
    {
      slug: "art-and-design",
      name: "Art and design",
      rationale:
        "Synthetic Art and design overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks1_description:
        "Example introductory text for Art and design at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Art and design at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Art and design at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Art and design at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "art-and-design" },
  ),

  // Citizenship
  fixtureSubSubject(
    {
      slug: "citizenship",
      name: "Citizenship",
      rationale:
        "Synthetic Citizenship overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
      ],
      ks3_description:
        "Example introductory text for Citizenship at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Citizenship at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "citizenship" },
  ),

  // Computing
  fixtureSubSubject(
    {
      slug: "computing",
      name: "Computing",
      rationale:
        "Synthetic Computing overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
        "Follow a glossary link to see how definitions are displayed.",
      ],
      ks1_description:
        "Example introductory text for Computing at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Computing at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Computing at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Computing at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "computing" },
  ),

  // Design and technology — two sub-subjects
  fixtureSubSubject(
    {
      slug: "design-and-technology",
      name: "Design and technology",
      rationale:
        "Synthetic Design and technology overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks1_description:
        "Example introductory text for Design and technology at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Design and technology at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Design and technology at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Design and technology at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "design-and-technology" },
  ),
  fixtureSubSubject(
    {
      slug: "cooking-and-nutrition",
      name: "Cooking and nutrition",
      rationale:
        "Synthetic Cooking and nutrition overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks1_description:
        "Example introductory text for Cooking and nutrition at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Cooking and nutrition at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Cooking and nutrition at key stage 3. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "design-and-technology" },
  ),

  // English — two sub-subjects
  fixtureSubSubject(
    {
      slug: "english",
      name: "English",
      rationale:
        "Synthetic English overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
        "Follow a glossary link to see how definitions are displayed.",
        "Compare the web page with its Markdown representation.",
      ],
      ks1_description:
        "Example introductory text for English at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for English at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for English at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for English at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "english" },
  ),
  fixtureSubSubject(
    {
      slug: "drama",
      name: "Drama",
      rationale:
        "Synthetic Drama overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks3_description:
        "Example introductory text for Drama at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Drama at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "english" },
  ),

  // Geography
  fixtureSubSubject(
    {
      slug: "geography",
      name: "Geography",
      rationale:
        "Synthetic Geography overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks1_description:
        "Example introductory text for Geography at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Geography at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Geography at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Geography at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "geography" },
  ),

  // History
  fixtureSubSubject(
    {
      slug: "history",
      name: "History",
      rationale:
        "Synthetic History overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks1_description:
        "Example introductory text for History at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for History at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for History at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for History at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "history" },
  ),

  // Languages
  fixtureSubSubject(
    {
      slug: "languages",
      name: "Languages",
      rationale:
        "Synthetic Languages overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks2_description:
        "Example introductory text for Languages at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Languages at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Languages at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "languages" },
  ),

  // Mathematics
  fixtureSubSubject(
    {
      slug: "mathematics",
      name: "Mathematics",
      rationale:
        "Synthetic Mathematics overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      tools_and_datasets:
        "Synthetic tools and datasets text for Mathematics. A sample table could contain the values 4, 7 and 11.",
      subject_practices: {
        title: "Mathematical practices",
        intro:
          "Synthetic practice groups demonstrate how headings and their statements are presented. They are display examples, not teaching guidance.",
        practices: [
          {
            name: "Comparing sample displays",
            statements: [
              "compare the first sample card with the second sample card",
              "describe a difference between two demonstration layouts",
            ],
          },
          {
            name: "Checking sample calculations",
            statements: [
              "inspect the sample calculation shown in the interface",
              "record the result in a fictional display table",
            ],
          },
        ],
      },
      ks1_description:
        "Example introductory text for Mathematics at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Mathematics at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Mathematics at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Mathematics at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "mathematics" },
  ),

  // Music
  fixtureSubSubject(
    {
      slug: "music",
      name: "Music",
      rationale:
        "Synthetic Music overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks1_description:
        "Example introductory text for Music at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Music at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Music at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Music at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "music" },
  ),

  // Physical education
  fixtureSubSubject(
    {
      slug: "physical-education",
      name: "Physical education",
      rationale:
        "Synthetic Physical education overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
        "Follow a glossary link to see how definitions are displayed.",
      ],
      subject_practices: {
        title: "Physical activity areas",
        practices: [
          {
            name: "Activity areas",
            statements: [
              "Synthetic activity example for exploring how a practice statement is displayed.",
            ],
          },
        ],
      },
      ks1_description:
        "Example introductory text for Physical education at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Physical education at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Physical education at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Physical education at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "physical-education" },
  ),

  // The sciences — three sub-subjects

  fixtureSubSubject(
    {
      slug: "biology",
      name: "Biology",
      rationale:
        "Synthetic Biology overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      // Deliberately populate a maths-only field on another subject to exercise
      // the subject-specific visibility rules.
      tools_and_datasets:
        "Synthetic tools and datasets text for Biology. A sample table could contain the values 4, 7 and 11.",
      ks3_description:
        "Example introductory text for Biology at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Biology at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "the-sciences" },
  ),
  fixtureSubSubject(
    {
      slug: "physics",
      name: "Physics",
      rationale:
        "Synthetic Physics overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks3_description:
        "Example introductory text for Physics at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Physics at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "the-sciences" },
  ),
  fixtureSubSubject(
    {
      slug: "chemistry",
      name: "Chemistry",
      rationale:
        "Synthetic Chemistry overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
        "Open a sample statement to inspect its additional information.",
      ],
      ks3_description:
        "Example introductory text for Chemistry at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Chemistry at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "the-sciences" },
  ),

  // Relationships, sex and health education — the one sub-subject browsed by
  // phase rather than key stage. A comma in the slug exercises URL encoding.
  fixtureSubSubject(
    {
      slug: "relationships,-sex-and-health-education",
      name: "Relationships, sex and health education",
      rationale:
        "Synthetic Relationships, sex and health education overview for exploring this interface. These examples demonstrate the layout and are not curriculum requirements.",
      aims: [
        "Explore the sample records using the subject navigation.",
        "Compare how the same example appears in different views.",
      ],
      ks1_description:
        "Example introductory text for Relationships, sex and health education at key stage 1. This fixture shows where a stage overview appears.",
      ks2_description:
        "Example introductory text for Relationships, sex and health education at key stage 2. This fixture shows where a stage overview appears.",
      ks3_description:
        "Example introductory text for Relationships, sex and health education at key stage 3. This fixture shows where a stage overview appears.",
      ks4_description:
        "Example introductory text for Relationships, sex and health education at key stage 4. This fixture shows where a stage overview appears.",
    },
    { subjectSlug: "relationships-sex-and-health-education" },
  ),
];

// ------------------------------------------------------------
// Strands — named, 2–7 per sub-subject
// ------------------------------------------------------------

const strandDefs: StrandDef[] = [
  // Art and design
  { slug: "making", name: "Making", subSubjectSlug: "art-and-design" },
  { slug: "creating", name: "Creating", subSubjectSlug: "art-and-design" },
  { slug: "evaluating", name: "Evaluating", subSubjectSlug: "art-and-design" },
  { slug: "exploring", name: "Exploring", subSubjectSlug: "art-and-design" },
  {
    slug: "art-history",
    name: "Art history",
    subSubjectSlug: "art-and-design",
  },

  // Citizenship
  {
    slug: "political-literacy",
    name: "Political literacy",
    subSubjectSlug: "citizenship",
  },
  {
    slug: "community-and-participation",
    name: "Community and participation",
    subSubjectSlug: "citizenship",
  },
  {
    slug: "rights-and-responsibilities",
    name: "Rights and responsibilities",
    subSubjectSlug: "citizenship",
  },

  // Computing
  {
    slug: "computer-science",
    name: "Computer science",
    subSubjectSlug: "computing",
  },
  {
    slug: "information-technology",
    name: "Information technology",
    subSubjectSlug: "computing",
  },
  {
    slug: "digital-literacy-strand",
    name: "Digital literacy",
    subSubjectSlug: "computing",
  },

  // Design and technology
  {
    slug: "designing",
    name: "Designing",
    subSubjectSlug: "design-and-technology",
  },
  {
    slug: "making-dt",
    name: "Making",
    subSubjectSlug: "design-and-technology",
  },
  {
    slug: "evaluating-dt",
    name: "Evaluating",
    subSubjectSlug: "design-and-technology",
  },
  {
    slug: "technical-knowledge",
    name: "Technical knowledge",
    subSubjectSlug: "design-and-technology",
  },

  // Cooking and nutrition
  {
    slug: "nutrition-principles",
    name: "Nutrition principles",
    subSubjectSlug: "cooking-and-nutrition",
  },
  {
    slug: "cooking-skills",
    name: "Cooking skills",
    subSubjectSlug: "cooking-and-nutrition",
  },
  {
    slug: "food-safety",
    name: "Food safety",
    subSubjectSlug: "cooking-and-nutrition",
  },

  // English
  { slug: "reading", name: "Reading", subSubjectSlug: "english" },
  { slug: "writing", name: "Writing", subSubjectSlug: "english" },
  {
    slug: "spoken-language",
    name: "Spoken language",
    subSubjectSlug: "english",
  },
  {
    slug: "grammar-and-vocabulary",
    name: "Grammar and vocabulary",
    subSubjectSlug: "english",
  },

  // Drama
  { slug: "performing", name: "Performing", subSubjectSlug: "drama" },
  { slug: "devising", name: "Devising", subSubjectSlug: "drama" },
  {
    slug: "responding-to-drama",
    name: "Responding to drama",
    subSubjectSlug: "drama",
  },

  // Geography
  {
    slug: "locational-knowledge",
    name: "Locational knowledge",
    subSubjectSlug: "geography",
  },
  {
    slug: "place-knowledge",
    name: "Place knowledge",
    subSubjectSlug: "geography",
  },
  {
    slug: "human-and-physical-geography",
    name: "Human and physical geography",
    subSubjectSlug: "geography",
  },
  {
    slug: "geographical-skills",
    name: "Geographical skills",
    subSubjectSlug: "geography",
  },

  // History
  {
    slug: "chronological-understanding",
    name: "Chronological understanding",
    subSubjectSlug: "history",
  },
  {
    slug: "historical-knowledge",
    name: "Historical knowledge",
    subSubjectSlug: "history",
  },
  {
    slug: "historical-interpretation",
    name: "Historical interpretation",
    subSubjectSlug: "history",
  },
  {
    slug: "historical-enquiry",
    name: "Historical enquiry",
    subSubjectSlug: "history",
  },

  // Languages
  { slug: "listening", name: "Listening", subSubjectSlug: "languages" },
  { slug: "speaking", name: "Speaking", subSubjectSlug: "languages" },
  { slug: "reading-languages", name: "Reading", subSubjectSlug: "languages" },
  { slug: "writing-languages", name: "Writing", subSubjectSlug: "languages" },
  // Vocabulary word lists. Shares a slug with the English "vocabulary" sub-strand,
  // which is safe because ids are namespaced by scope (strand vs sub-strand).
  { slug: "vocabulary", name: "Vocabulary", subSubjectSlug: "languages" },
  // Phonics tables. Taught across KS2 and KS3 together.
  { slug: "phonics", name: "Phonics", subSubjectSlug: "languages" },

  // Mathematics
  { slug: "number", name: "Number", subSubjectSlug: "mathematics" },
  { slug: "algebra", name: "Algebra", subSubjectSlug: "mathematics" },
  {
    slug: "ratio-and-proportion",
    name: "Ratio and proportion",
    subSubjectSlug: "mathematics",
  },
  { slug: "geometry", name: "Geometry", subSubjectSlug: "mathematics" },
  { slug: "probability", name: "Probability", subSubjectSlug: "mathematics" },
  { slug: "statistics", name: "Statistics", subSubjectSlug: "mathematics" },

  // Music
  { slug: "performing-music", name: "Performing", subSubjectSlug: "music" },
  { slug: "composing", name: "Composing", subSubjectSlug: "music" },
  {
    slug: "listening-and-appraising",
    name: "Listening and appraising",
    subSubjectSlug: "music",
  },

  // Physical education
  {
    slug: "physical-development",
    name: "Physical development",
    subSubjectSlug: "physical-education",
  },
  {
    slug: "health-and-fitness",
    name: "Health and fitness",
    subSubjectSlug: "physical-education",
  },
  {
    slug: "competitive-sport",
    name: "Competitive sport",
    subSubjectSlug: "physical-education",
  },

  // Biology
  {
    slug: "cells-and-organisation",
    name: "Cells and organisation",
    subSubjectSlug: "biology",
  },
  {
    slug: "health-and-disease",
    name: "Health and disease",
    subSubjectSlug: "biology",
  },
  {
    slug: "genetics-and-evolution",
    name: "Genetics and evolution",
    subSubjectSlug: "biology",
  },
  { slug: "ecology", name: "Ecology", subSubjectSlug: "biology" },

  // Physics
  { slug: "forces", name: "Forces", subSubjectSlug: "physics" },
  { slug: "energy", name: "Energy", subSubjectSlug: "physics" },
  { slug: "waves", name: "Waves", subSubjectSlug: "physics" },
  {
    slug: "electricity-and-magnetism",
    name: "Electricity and magnetism",
    subSubjectSlug: "physics",
  },
  {
    slug: "practices-and-ways-of-thinking-of-physics",
    name: "Practices and ways of thinking of physics",
    subSubjectSlug: "physics",
  },

  // Chemistry
  {
    slug: "atomic-structure",
    name: "Atomic structure",
    subSubjectSlug: "chemistry",
  },
  {
    slug: "bonding-and-structure",
    name: "Bonding and structure",
    subSubjectSlug: "chemistry",
  },
  {
    slug: "chemical-reactions",
    name: "Chemical reactions",
    subSubjectSlug: "chemistry",
  },
  {
    slug: "quantitative-chemistry",
    name: "Quantitative chemistry",
    subSubjectSlug: "chemistry",
  },

  // Delivered by several sub-subjects
  {
    slug: "thinking-and-working-scientifically",
    name: "Thinking and working scientifically",
    subSubjectSlug: "chemistry",
    deliverySubjectSlugs: ["chemistry", "biology", "physics"],
  },

  // Relationships, sex and health education
  {
    slug: "relationships",
    name: "Relationships",
    subSubjectSlug: "relationships,-sex-and-health-education",
  },
  {
    slug: "health-and-wellbeing",
    name: "Health and wellbeing",
    subSubjectSlug: "relationships,-sex-and-health-education",
  },
];

const strandData: Strand[] = strandDefs.map((def) =>
  fixtureStrand(
    { slug: def.slug, name: def.name },
    {
      subSubjectSlug: def.subSubjectSlug,
      deliverySubjectSlugs: def.deliverySubjectSlugs,
    },
  ),
);

// ------------------------------------------------------------
// Sub-strands — named, 2–6 per strand
// ------------------------------------------------------------

const subStrandDefs: SubStrandDef[] = [
  // Art and design – Making
  { slug: "drawing", name: "Drawing", strandSlug: "making" },
  { slug: "painting", name: "Painting", strandSlug: "making" },
  {
    slug: "sculpture",
    name: "Sculpture",
    strandSlug: "making",
    statement: "Pupils should be taught how to...",
  },
  // Art and design – Creating
  // Mirrors the strand: a strand with no sub-strand split of its own.
  {
    slug: "design-process",
    name: "Creating",
    description: "Strand description",
    strandSlug: "creating",
    duplicatesStrand: true,
  },
  { slug: "printmaking", name: "Printmaking", strandSlug: "creating" },
  // Art and design – Evaluating
  {
    slug: "critical-analysis",
    name: "Critical analysis",
    strandSlug: "evaluating",
  },
  {
    slug: "self-evaluation",
    name: "Self-evaluation",
    strandSlug: "evaluating",
  },
  // Art and design – Exploring
  // Only a sub-strand mirroring the strand, so nothing to filter by.
  {
    slug: "exploring-ideas",
    name: "Exploring",
    description: "Strand description",
    strandSlug: "exploring",
    duplicatesStrand: true,
  },
  // Art and design – Art history
  {
    slug: "artists-and-movements",
    name: "Artists and movements",
    strandSlug: "art-history",
  },
  {
    slug: "cultural-context",
    name: "Cultural context",
    strandSlug: "art-history",
  },

  // Citizenship – Political literacy
  {
    slug: "democracy-and-government",
    name: "Democracy and government",
    strandSlug: "political-literacy",
  },
  {
    slug: "law-and-justice",
    name: "Law and justice",
    strandSlug: "political-literacy",
  },
  // Citizenship – Community and participation
  {
    slug: "active-citizenship",
    name: "Active citizenship",
    strandSlug: "community-and-participation",
  },
  {
    slug: "volunteering",
    name: "Volunteering",
    strandSlug: "community-and-participation",
  },
  // Citizenship – Rights and responsibilities
  {
    slug: "human-rights",
    name: "Human rights",
    strandSlug: "rights-and-responsibilities",
  },
  {
    slug: "global-citizenship",
    name: "Global citizenship",
    strandSlug: "rights-and-responsibilities",
  },

  // Computing – Computer science
  {
    slug: "algorithms",
    name: "Algorithms",
    strandSlug: "computer-science",
    progression_ks1:
      "Synthetic progression example for Algorithms at key stage 1.",
    progression_ks2:
      "Synthetic progression example for Algorithms at key stage 2.",
    progression_ks3:
      "Synthetic progression example for Algorithms at key stage 3.",
    progression_ks4:
      "Synthetic progression example for Algorithms at key stage 4.",
  },
  { slug: "programming", name: "Programming", strandSlug: "computer-science" },
  {
    slug: "data-representation",
    name: "Data representation",
    strandSlug: "computer-science",
  },
  // Computing – Information technology
  {
    slug: "digital-creation",
    name: "Digital creation",
    strandSlug: "information-technology",
  },
  {
    slug: "data-and-information",
    name: "Data and information",
    strandSlug: "information-technology",
  },
  // Computing – Digital literacy
  {
    slug: "online-safety",
    name: "Online safety",
    strandSlug: "digital-literacy-strand",
  },
  {
    slug: "digital-communication",
    name: "Digital communication",
    strandSlug: "digital-literacy-strand",
  },

  // Design and technology – Designing
  {
    slug: "research-and-criteria",
    name: "Research and criteria",
    strandSlug: "designing",
  },
  {
    slug: "generating-ideas",
    name: "Generating ideas",
    strandSlug: "designing",
  },
  // DT – Making
  { slug: "material-skills", name: "Material skills", strandSlug: "making-dt" },
  {
    slug: "construction-techniques",
    name: "Construction techniques",
    strandSlug: "making-dt",
  },
  // DT – Evaluating
  {
    slug: "testing-and-evaluating",
    name: "Testing and evaluating",
    strandSlug: "evaluating-dt",
  },
  {
    slug: "existing-products",
    name: "Existing products",
    strandSlug: "evaluating-dt",
  },
  // DT – Technical knowledge
  { slug: "structures", name: "Structures", strandSlug: "technical-knowledge" },
  {
    slug: "mechanisms-and-electrical-systems",
    name: "Mechanisms and electrical systems",
    strandSlug: "technical-knowledge",
  },

  // Cooking and nutrition
  {
    slug: "macronutrients",
    name: "Macronutrients",
    strandSlug: "nutrition-principles",
  },
  {
    slug: "micronutrients",
    name: "Micronutrients",
    strandSlug: "nutrition-principles",
  },
  { slug: "knife-skills", name: "Knife skills", strandSlug: "cooking-skills" },
  {
    slug: "heat-and-cooking-methods",
    name: "Heat and cooking methods",
    strandSlug: "cooking-skills",
  },
  {
    slug: "hygiene-and-safety",
    name: "Hygiene and safety",
    strandSlug: "food-safety",
  },
  {
    slug: "storage-and-preservation",
    name: "Storage and preservation",
    strandSlug: "food-safety",
  },

  // English – Reading
  {
    slug: "word-reading",
    name: "Word reading",
    strandSlug: "reading",
    progression_ks1:
      "Synthetic progression example for Word reading at key stage 1.",
    progression_ks2:
      "Synthetic progression example for Word reading at key stage 2.",
    progression_ks3:
      "Synthetic progression example for Word reading at key stage 3.",
    progression_ks4:
      "Synthetic progression example for Word reading at key stage 4.",
  },
  {
    slug: "reading-comprehension",
    name: "Reading comprehension",
    strandSlug: "reading",
  },
  // English – Writing
  { slug: "transcription", name: "Transcription", strandSlug: "writing" },
  { slug: "composition", name: "Composition", strandSlug: "writing" },
  // English – Spoken language
  {
    slug: "knowledge-about-speaking-and-listening",
    name: "Knowledge about speaking, listening and communication",
    strandSlug: "spoken-language",
  },
  {
    slug: "discussion-and-debate",
    name: "Discussion and debate",
    strandSlug: "spoken-language",
  },
  // English – Grammar and vocabulary
  { slug: "grammar", name: "Grammar", strandSlug: "grammar-and-vocabulary" },
  {
    slug: "vocabulary",
    name: "Vocabulary",
    strandSlug: "grammar-and-vocabulary",
  },

  // Drama
  {
    slug: "voice-and-movement",
    name: "Voice and movement",
    strandSlug: "performing",
  },
  {
    slug: "character-and-role",
    name: "Character and role",
    strandSlug: "performing",
  },
  {
    slug: "devising-process",
    name: "Devising process",
    strandSlug: "devising",
  },
  {
    slug: "collaborative-skills",
    name: "Collaborative skills",
    strandSlug: "devising",
  },
  {
    slug: "analysing-drama",
    name: "Analysing drama",
    strandSlug: "responding-to-drama",
  },
  {
    slug: "theatre-history",
    name: "Theatre history",
    strandSlug: "responding-to-drama",
  },

  // Geography
  {
    slug: "world-geography",
    name: "World geography",
    strandSlug: "locational-knowledge",
  },
  {
    slug: "uk-geography",
    name: "UK geography",
    strandSlug: "locational-knowledge",
  },
  {
    slug: "contrasting-localities",
    name: "Contrasting localities",
    strandSlug: "place-knowledge",
  },
  {
    slug: "settlement-and-land-use",
    name: "Settlement and land use",
    strandSlug: "place-knowledge",
  },
  {
    slug: "physical-processes",
    name: "Physical processes",
    strandSlug: "human-and-physical-geography",
  },
  {
    slug: "human-processes",
    name: "Human processes",
    strandSlug: "human-and-physical-geography",
  },
  { slug: "fieldwork", name: "Fieldwork", strandSlug: "geographical-skills" },
  {
    slug: "maps-and-atlases",
    name: "Maps and atlases",
    strandSlug: "geographical-skills",
  },

  // History
  {
    slug: "time-and-chronology",
    name: "Time and chronology",
    strandSlug: "chronological-understanding",
  },
  {
    slug: "change-and-continuity",
    name: "Change and continuity",
    strandSlug: "chronological-understanding",
  },
  {
    slug: "british-history",
    name: "British history",
    strandSlug: "historical-knowledge",
  },
  {
    slug: "world-history",
    name: "World history",
    strandSlug: "historical-knowledge",
    statement: "Pupils should be taught about...",
  },
  {
    slug: "sources-and-evidence",
    name: "Sources and evidence",
    strandSlug: "historical-interpretation",
    statement: "Pupils should be taught to/about...",
  },
  {
    slug: "significance-and-perspective",
    name: "Significance and perspective",
    strandSlug: "historical-interpretation",
    statement: "Pupils should be taught how to/about...",
  },
  {
    slug: "enquiry-skills",
    name: "Enquiry skills",
    strandSlug: "historical-enquiry",
  },
  {
    slug: "communicating-history",
    name: "Communicating history",
    strandSlug: "historical-enquiry",
  },

  // Languages
  {
    slug: "spoken-comprehension",
    name: "Spoken comprehension",
    strandSlug: "listening",
  },
  {
    slug: "phonics-and-pronunciation",
    name: "Phonics and pronunciation",
    strandSlug: "listening",
  },
  {
    slug: "spoken-production",
    name: "Spoken production",
    strandSlug: "speaking",
  },
  { slug: "interaction", name: "Interaction", strandSlug: "speaking" },
  {
    slug: "reading-comprehension-lang",
    name: "Reading comprehension",
    strandSlug: "reading-languages",
  },
  {
    slug: "reading-for-pleasure-lang",
    name: "Reading for pleasure",
    strandSlug: "reading-languages",
  },
  {
    slug: "writing-accuracy",
    name: "Writing accuracy",
    strandSlug: "writing-languages",
  },
  {
    slug: "writing-for-purpose",
    name: "Writing for purpose",
    strandSlug: "writing-languages",
  },
  // Languages – Vocabulary. Two word classes exercise grouped tables.
  { slug: "nouns", name: "Nouns", strandSlug: "vocabulary" },
  {
    slug: "greetings-and-social-communication",
    name: "Greetings and social communication",
    strandSlug: "vocabulary",
  },
  // Languages – Phonics. One table per sub-strand. No statement;
  // SubStrandCard supplies it.
  ...phonicsSubStrandDefs.map((def) => ({
    ...def,
    strandSlug: "phonics",
  })),

  // Mathematics – Number
  {
    slug: "place-value",
    name: "Place value",
    strandSlug: "number",
    progression_ks1:
      "Synthetic progression example for Place value at key stage 1.",
    progression_ks2:
      "Synthetic progression example for Place value at key stage 2.",
    progression_ks3:
      "Synthetic progression example for Place value at key stage 3.",
    progression_ks4:
      "Synthetic progression example for Place value at key stage 4.",
  },
  {
    slug: "addition-and-subtraction",
    name: "Addition and subtraction",
    strandSlug: "number",
  },
  {
    slug: "multiplication-and-division",
    name: "Multiplication and division",
    strandSlug: "number",
  },
  { slug: "fractions", name: "Fractions", strandSlug: "number" },
  // Maths – Algebra
  {
    slug: "expressions-and-equations",
    name: "Expressions and equations",
    strandSlug: "algebra",
  },
  { slug: "sequences", name: "Sequences", strandSlug: "algebra" },
  { slug: "graphs", name: "Graphs", strandSlug: "algebra" },
  // Maths – Ratio
  { slug: "ratio", name: "Ratio", strandSlug: "ratio-and-proportion" },
  {
    slug: "proportion",
    name: "Proportion",
    strandSlug: "ratio-and-proportion",
  },
  // Maths – Geometry
  {
    slug: "properties-of-shapes",
    name: "Properties of shapes",
    strandSlug: "geometry",
  },
  {
    slug: "position-and-direction",
    name: "Position and direction",
    strandSlug: "geometry",
  },
  // Maths – Probability
  {
    slug: "basic-probability",
    name: "Basic probability",
    strandSlug: "probability",
  },
  {
    slug: "combined-events",
    name: "Combined events",
    strandSlug: "probability",
  },
  // Maths – Statistics
  {
    slug: "collecting-and-representing-data",
    name: "Collecting and representing data",
    strandSlug: "statistics",
  },
  {
    slug: "interpreting-data",
    name: "Interpreting data",
    strandSlug: "statistics",
  },

  // Music
  { slug: "singing", name: "Singing", strandSlug: "performing-music" },
  {
    slug: "instrumental-performance",
    name: "Instrumental performance",
    strandSlug: "performing-music",
  },
  { slug: "improvisation", name: "Improvisation", strandSlug: "composing" },
  {
    slug: "composition-skills",
    name: "Composition skills",
    strandSlug: "composing",
  },
  {
    slug: "musical-elements",
    name: "Musical elements",
    strandSlug: "listening-and-appraising",
  },
  {
    slug: "music-history",
    name: "Music history",
    strandSlug: "listening-and-appraising",
  },

  // PE
  {
    slug: "fundamental-movement-skills",
    name: "Fundamental movement skills",
    strandSlug: "physical-development",
  },
  {
    slug: "coordination-and-agility",
    name: "Coordination and agility",
    strandSlug: "physical-development",
  },
  {
    slug: "physical-activity",
    name: "Physical activity",
    strandSlug: "health-and-fitness",
  },
  {
    slug: "healthy-lifestyle",
    name: "Healthy lifestyle",
    strandSlug: "health-and-fitness",
  },
  {
    slug: "games-and-sports",
    name: "Games and sports",
    strandSlug: "competitive-sport",
  },
  { slug: "athletics", name: "Athletics", strandSlug: "competitive-sport" },

  // Biology
  {
    slug: "cell-biology",
    name: "Cell biology",
    strandSlug: "cells-and-organisation",
  },
  {
    slug: "organisation-and-systems",
    name: "Organisation and systems",
    strandSlug: "cells-and-organisation",
  },
  {
    slug: "disease-and-immune-system",
    name: "Disease and immune system",
    strandSlug: "health-and-disease",
  },
  {
    slug: "nutrition-and-digestion",
    name: "Nutrition and digestion",
    strandSlug: "health-and-disease",
  },
  {
    slug: "inheritance",
    name: "Inheritance",
    strandSlug: "genetics-and-evolution",
  },
  {
    slug: "natural-selection",
    name: "Natural selection",
    strandSlug: "genetics-and-evolution",
  },
  { slug: "ecosystems", name: "Ecosystems", strandSlug: "ecology" },
  { slug: "interdependence", name: "Interdependence", strandSlug: "ecology" },

  // Physics
  {
    slug: "contact-and-non-contact-forces",
    name: "Contact and non-contact forces",
    strandSlug: "forces",
  },
  { slug: "motion", name: "Motion", strandSlug: "forces" },
  { slug: "energy-transfer", name: "Energy transfer", strandSlug: "energy" },
  {
    slug: "energy-and-thermal-physics",
    name: "Energy and thermal physics",
    strandSlug: "energy",
  },
  { slug: "light", name: "Light", strandSlug: "waves" },
  { slug: "sound", name: "Sound", strandSlug: "waves" },
  {
    slug: "circuits",
    name: "Circuits",
    strandSlug: "electricity-and-magnetism",
  },
  {
    slug: "magnetism",
    name: "Magnetism",
    strandSlug: "electricity-and-magnetism",
  },
  {
    slug: "procedural-knowledge",
    name: "Procedural knowledge",
    strandSlug: "practices-and-ways-of-thinking-of-physics",
  },
  {
    slug: "physics-models-and-theories",
    name: "Physics models and theories",
    strandSlug: "practices-and-ways-of-thinking-of-physics",
  },

  // Chemistry
  {
    slug: "atoms-elements-and-compounds",
    name: "Atoms, elements and compounds",
    strandSlug: "atomic-structure",
  },
  {
    slug: "periodic-table",
    name: "The periodic table",
    strandSlug: "atomic-structure",
  },
  {
    slug: "ionic-and-covalent-bonding",
    name: "Ionic and covalent bonding",
    strandSlug: "bonding-and-structure",
  },
  {
    slug: "properties-of-materials",
    name: "Properties of materials",
    strandSlug: "bonding-and-structure",
  },
  {
    slug: "types-of-chemical-reactions",
    name: "Types of chemical reactions",
    strandSlug: "chemical-reactions",
  },
  {
    slug: "acids-and-bases",
    name: "Acids and bases",
    strandSlug: "chemical-reactions",
  },
  {
    slug: "moles-and-calculations",
    name: "Moles and calculations",
    strandSlug: "quantitative-chemistry",
  },
  {
    slug: "yields-and-atom-economy",
    name: "Yields and atom economy",
    strandSlug: "quantitative-chemistry",
  },

  // The sciences - Thinking and working scientifically
  {
    slug: "scientific-attitudes-languages-and-ways-of-thinking-and-reasoning",
    name: "Scientific attitudes, languages and ways of thinking and reasoning",
    strandSlug: "thinking-and-working-scientifically",
  },
  {
    slug: "experimental-skills-and-strategies",
    name: "Experimental skills and strategies",
    strandSlug: "thinking-and-working-scientifically",
  },
  {
    slug: "numerical-skills-and-techniques",
    name: "Numerical skills and techniques",
    strandSlug: "thinking-and-working-scientifically",
  },
  {
    slug: "exploring-and-explaining-the-biological-world",
    name: "Exploring and explaining the biological world",
    strandSlug: "thinking-and-working-scientifically",
    deliverySubjectSlugs: ["biology"],
  },
  {
    slug: "thinking-and-working-scientifically-in-chemistry",
    name: "Thinking and working scientifically in chemistry",
    strandSlug: "thinking-and-working-scientifically",
    deliverySubjectSlugs: ["chemistry"],
  },
  {
    slug: "thinking-and-working-scientifically-in-physics",
    name: "Thinking and working scientifically in physics",
    strandSlug: "thinking-and-working-scientifically",
    deliverySubjectSlugs: ["physics"],
  },

  // RSHE – Relationships
  {
    slug: "families-and-friendships",
    name: "Families and friendships",
    strandSlug: "relationships",
    statement: "Curriculum content:",
  },
  {
    slug: "respectful-relationships",
    name: "Respectful relationships",
    strandSlug: "relationships",
    statement: "Curriculum content:",
  },
  // RSHE – Health and wellbeing
  {
    slug: "physical-health",
    name: "Physical health",
    strandSlug: "health-and-wellbeing",
    statement: "Curriculum content:",
  },
  {
    slug: "mental-wellbeing",
    name: "Mental wellbeing",
    strandSlug: "health-and-wellbeing",
    statement: "Curriculum content:",
  },
];

const strandDeliveryBySlug = new Map(
  strandDefs.map((def) => [
    def.slug,
    def.deliverySubjectSlugs ?? [def.subSubjectSlug],
  ]),
);

// A sub-strand without its own delivery list is delivered by every sub-subject
// delivering its strand.
function deliverySubjectSlugsFor(def: SubStrandDef) {
  return (
    def.deliverySubjectSlugs ?? strandDeliveryBySlug.get(def.strandSlug) ?? []
  );
}

const subStrandData: SubStrand[] = subStrandDefs.map((def) =>
  fixtureSubStrand(
    {
      slug: def.slug,
      name: def.name,
      description: def.description ?? `${def.name} description.`,
      progression_ks1: def.progression_ks1 ?? "",
      progression_ks2: def.progression_ks2 ?? "",
      progression_ks3: def.progression_ks3 ?? "",
      progression_ks4: def.progression_ks4 ?? "",
      stem: "Pupils should be taught",
      statement: def.statement ?? "Pupils should be taught to...",
      duplicatesStrand: def.duplicatesStrand ?? false,
    },
    {
      strandSlug: def.strandSlug,
      deliverySubjectSlugs: deliverySubjectSlugsFor(def),
      strandDeliverySubjectSlugs: strandDeliveryBySlug.get(def.strandSlug),
    },
  ),
);

// ------------------------------------------------------------
// Content descriptors
// Year groups only for Mathematics, The sciences (biology/physics/chemistry), and English.
// ------------------------------------------------------------

const yearGroupSubStrands = new Set([
  // Mathematics
  "place-value",
  "addition-and-subtraction",
  "multiplication-and-division",
  "fractions",
  "expressions-and-equations",
  "sequences",
  "graphs",
  "ratio",
  "proportion",
  "properties-of-shapes",
  "position-and-direction",
  "basic-probability",
  "combined-events",
  "collecting-and-representing-data",
  "interpreting-data",
  // English (uses year3&4 / year5&6 combined groups — see englishSubStrands)
  "word-reading",
  "reading-comprehension",
  "transcription",
  "composition",
  "knowledge-about-speaking-and-listening",
  "discussion-and-debate",
  "grammar",
  "vocabulary",
  // The sciences (KS1/KS2 uses year groups). Thinking and working
  // scientifically is left out: it is authored per key stage.
  "cell-biology",
  "organisation-and-systems",
  "disease-and-immune-system",
  "nutrition-and-digestion",
  "inheritance",
  "natural-selection",
  "ecosystems",
  "interdependence",
  "contact-and-non-contact-forces",
  "motion",
  "energy-transfer",
  "energy-and-thermal-physics",
  "light",
  "sound",
  "circuits",
  "magnetism",
  "atoms-elements-and-compounds",
  "periodic-table",
  "ionic-and-covalent-bonding",
  "properties-of-materials",
  "types-of-chemical-reactions",
  "acids-and-bases",
  "moles-and-calculations",
  "yields-and-atom-economy",
]);

// Maths CDs get an additional Higher type CD at KS4
const mathsSubStrands = new Set([
  "place-value",
  "addition-and-subtraction",
  "multiplication-and-division",
  "fractions",
  "expressions-and-equations",
  "sequences",
  "graphs",
  "ratio",
  "proportion",
  "properties-of-shapes",
  "position-and-direction",
  "basic-probability",
  "combined-events",
  "collecting-and-representing-data",
  "interpreting-data",
]);

// English CDs use year1, year2, year3&4, year5&6 (combined KS2 groups)
const englishSubStrands = new Set([
  "word-reading",
  "reading-comprehension",
  "transcription",
  "composition",
  "knowledge-about-speaking-and-listening",
  "discussion-and-debate",
  "grammar",
  "vocabulary",
]);

// Sub-strands whose CDs will have some sub-content descriptors
const subStrandsWithSubCDs = new Set([
  "word-reading",
  "algorithms",
  "ecosystems",
  "place-value",
  "composition",
  // History choice-set substrands — SCDs represent the non-statutory options
  "british-history",
  "world-history",
]);

// History sub-strands whose CDs are choice sets: their SCDs are non-statutory
// content to select from.
const choiceSetSubStrands = new Set(["british-history", "world-history"]);

// RSHE sub-strands hold content on the combined key stages the phase view is
// built from, so there is exactly one bucket per phase.
const phaseSubStrands = new Set([
  "families-and-friendships",
  "respectful-relationships",
  "physical-health",
  "mental-wellbeing",
]);

// Languages vocabulary sub-strands. Their content descriptors are word lists of
// single words rather than statements, so they are authored explicitly below instead
// of going through the generic per-key-stage generator.
const wordListSubStrands = new Set([
  "nouns",
  "greetings-and-social-communication",
]);

// Languages phonics sub-strands. Their content descriptors are phonemes - one
// table row each - so they are authored explicitly below as well.
const phonemeSubStrands = new Set(phonicsSubStrandDefs.map((def) => def.slug));

const contentDescriptorData: ContentDescriptor[] = subStrandData.flatMap(
  (subStrand) => {
    if (
      wordListSubStrands.has(subStrand.slug) ||
      phonemeSubStrands.has(subStrand.slug)
    ) {
      return [];
    }

    const hasYearGroups = yearGroupSubStrands.has(subStrand.slug);

    if (phaseSubStrands.has(subStrand.slug)) {
      return (["ks1&ks2", "ks3&ks4"] as const).map((ks) =>
        fixtureContentDescriptor(
          {
            slug: `${subStrand.slug}.${ks}`,
            name: `${subStrand.name} — ${ks.toUpperCase()}`,
            keystage: ks,
          },
          { subStrandSlug: subStrand.slug },
        ),
      );
    }

    if (hasYearGroups) {
      const isEnglish = englishSubStrands.has(subStrand.slug);
      // KS1 & KS2 content descriptors split by year; KS3 & KS4 are stage-level.
      // English uses combined year3&4 / year5&6 groups for KS2.
      const ks2Descriptors = isEnglish
        ? [
            fixtureContentDescriptor(
              {
                slug: `${subStrand.slug}.year3&4`,
                name: `${subStrand.name} — Year 3 & 4`,
                keystage: "ks2",
                yeargroup: "year3&4",
              },
              { subStrandSlug: subStrand.slug },
            ),
            fixtureContentDescriptor(
              {
                slug: `${subStrand.slug}.year5&6`,
                name: `${subStrand.name} — Year 5 & 6`,
                keystage: "ks2",
                yeargroup: "year5&6",
              },
              { subStrandSlug: subStrand.slug },
            ),
          ]
        : [
            fixtureContentDescriptor(
              {
                slug: `${subStrand.slug}.year3`,
                name: `${subStrand.name} — Year 3`,
                keystage: "ks2",
                yeargroup: "year3",
              },
              { subStrandSlug: subStrand.slug },
            ),
            fixtureContentDescriptor(
              {
                slug: `${subStrand.slug}.year4`,
                name: `${subStrand.name} — Year 4`,
                keystage: "ks2",
                yeargroup: "year4",
              },
              { subStrandSlug: subStrand.slug },
            ),
            fixtureContentDescriptor(
              {
                slug: `${subStrand.slug}.year5`,
                name: `${subStrand.name} — Year 5`,
                keystage: "ks2",
                yeargroup: "year5",
              },
              { subStrandSlug: subStrand.slug },
            ),
            fixtureContentDescriptor(
              {
                slug: `${subStrand.slug}.year6`,
                name: `${subStrand.name} — Year 6`,
                keystage: "ks2",
                yeargroup: "year6",
              },
              { subStrandSlug: subStrand.slug },
            ),
          ];

      return [
        fixtureContentDescriptor(
          {
            slug: `${subStrand.slug}.year1`,
            name: `${subStrand.name} — Year 1`,
            keystage: "ks1",
            yeargroup: "year1",
          },
          { subStrandSlug: subStrand.slug },
        ),
        fixtureContentDescriptor(
          {
            slug: `${subStrand.slug}.year2`,
            name: `${subStrand.name} — Year 2 $$2^2$$ test`,
            keystage: "ks1",
            yeargroup: "year2",
          },
          { subStrandSlug: subStrand.slug },
        ),
        ...ks2Descriptors,
        fixtureContentDescriptor(
          {
            slug: `${subStrand.slug}.ks3`,
            name: `${subStrand.name} — KS3`,
            keystage: "ks3",
          },
          { subStrandSlug: subStrand.slug },
        ),
        fixtureContentDescriptor(
          {
            slug: `${subStrand.slug}.ks4`,
            name: `${subStrand.name} — KS4`,
            keystage: "ks4",
          },
          { subStrandSlug: subStrand.slug },
        ),
        ...(mathsSubStrands.has(subStrand.slug)
          ? [
              fixtureContentDescriptor(
                {
                  slug: `${subStrand.slug}.ks4.higher`,
                  name: `${subStrand.name} — KS4 Higher`,
                  keystage: "ks4",
                  type: "higher",
                },
                { subStrandSlug: subStrand.slug },
              ),
            ]
          : []),
      ];
    }

    // Non-year-group sub-strands: one CD per key stage
    return (["ks1", "ks2", "ks3", "ks4"] as const).map((ks) =>
      fixtureContentDescriptor(
        {
          slug: `${subStrand.slug}.${ks}`,
          name: `${subStrand.name} — ${ks.toUpperCase()}`,
          keystage: ks,
          ...(choiceSetSubStrands.has(subStrand.slug)
            ? { type: "choice-set" as const }
            : {}),
        },
        { subStrandSlug: subStrand.slug },
      ),
    );
  },
);

// ------------------------------------------------------------
// Sub-content descriptors — only for select content descriptors
// ------------------------------------------------------------

const subContentDescriptorData: SubContentDescriptor[] = contentDescriptorData
  .filter((cd) => subStrandsWithSubCDs.has(cd.slug.split(".")[0]!))
  .flatMap((cd) => {
    return [0, 1, 2].map((i) =>
      fixtureSubContentDescriptor(
        {
          slug: `${cd.slug}.sub-${i}`,
          name: `${cd.name}, part ${i + 1}`,
          ...(cd.type === "higher" ? { type: "higher" as const } : {}),
        },
        { contentDescriptorSlug: cd.slug },
      ),
    );
  });

// ------------------------------------------------------------
// Languages vocabulary word lists
// Authored explicitly rather than generated: each sub-content descriptor is a single
// sample token carrying invented values in the French, Spanish and German
// columns. These are display samples, not vocabulary or translation guidance.
// Column values use the repeatable `supporting_guidance` field.
// ------------------------------------------------------------

type LemmaDef = {
  slug: string;
  name: string;
  // French, Spanish, German. Position identifies the language, so an untranslated word
  // holds a blank entry rather than dropping one.
  translations: string[];
};

type WordListDef = {
  subStrandSlug: string;
  slug: string;
  name: string;
  keystage: KeyStage;
  lemmas: LemmaDef[];
};

const wordListDefs: WordListDef[] = [
  {
    subStrandSlug: "greetings-and-social-communication",
    slug: "sample-greetings",
    name: "Synthetic greetings table",
    keystage: "ks2",
    lemmas: [
      {
        slug: "sample-one",
        name: "Sample greeting one!",
        translations: ["fr-é-one!", "es-ñ-one!", "de-ü-one!"],
      },
      {
        slug: "sample-two",
        name: "Sample greeting two!",
        translations: ["fr-é-two!", "es-ñ-two!", "de-ü-two!"],
      },
      {
        slug: "sample-three",
        name: "Sample greeting three!",
        translations: ["fr-é-three!", "es-ñ-three!", "de-ü-three!"],
      },
    ],
  },
  {
    subStrandSlug: "nouns",
    slug: "sample-nouns-ks2",
    name: "Synthetic noun table",
    keystage: "ks2",
    lemmas: [
      {
        slug: "sample-four",
        name: "Sample token four",
        translations: ["fr-é-four (m)", "es-ñ-four (m)", "de-ü-four (n)"],
      },
      {
        slug: "sample-five",
        name: "Sample token five",
        translations: ["fr-é-five (f)", "es-ñ-five (f)", "de-ü-five (m)"],
      },
    ],
  },
  {
    subStrandSlug: "nouns",
    slug: "sample-nouns-ks3",
    name: "Synthetic noun table",
    keystage: "ks3",
    lemmas: [
      {
        slug: "sample-six",
        name: "Sample token six",
        translations: ["fr-é-six (m)", "es-ñ-six (m)", "de-ü-six (n)"],
      },
      // Keep the missing middle value so the final value stays in the German column.
      {
        slug: "sample-seven",
        name: "Sample token seven",
        translations: ["fr-é-seven (m)", "", "de-ü-seven (n)"],
      },
    ],
  },
];

const vocabularyContentDescriptorData: ContentDescriptor[] = wordListDefs.map(
  (def) =>
    fixtureContentDescriptor(
      {
        slug: def.slug,
        name: def.name,
        keystage: def.keystage,
        type: "word-list",
      },
      { subStrandSlug: def.subStrandSlug },
    ),
);

const vocabularySubContentDescriptorData: SubContentDescriptor[] =
  wordListDefs.flatMap((def) =>
    def.lemmas.map((lemma) =>
      fixtureSubContentDescriptor(
        {
          slug: `${def.slug}.${lemma.slug}`,
          name: lemma.name,
          supporting_guidance: lemma.translations,
        },
        { contentDescriptorSlug: def.slug },
      ),
    ),
  );

// ------------------------------------------------------------
// Languages phonics - one phoneme per content descriptor (see ./phonics)
// ------------------------------------------------------------

const phonemeContentDescriptorData: ContentDescriptor[] = phonemeDefs.map(
  (def) =>
    fixtureContentDescriptor(
      {
        slug: def.slug,
        name: def.name,
        type: "phoneme",
        keystage: "ks2&ks3",
        languageVariants: def.variants,
      },
      { subStrandSlug: def.subStrandSlug },
    ),
);

// ------------------------------------------------------------
// Supporting guidance overrides — enables testing of the Additional information modal
// ------------------------------------------------------------

const cdSupportingGuidance: Record<string, string> = {
  "british-history.ks3":
    "Synthetic supporting guidance for a fictional museum display. A curator arranges three invented objects on numbered shelves and records which label belongs to each object. The objects are a silver paper kite, a blue wooden star and a green glass cube. None describes a historical event or a curriculum requirement. This longer example exercises the additional-information dialog when its text wraps across several lines. A visitor can inspect each shelf, compare the labels and return to the main display. The curator then moves the wooden star to a different shelf and writes a second set of labels. Comparing the two arrangements gives the demonstration enough text to show paragraph wrapping, scrolling and the relationship between a parent statement and its child examples. The labels and objects exist only within this sample. They have no connection to a real museum collection, teaching programme or published curriculum. The final shelf is left empty so the fictional display also includes a space without an object.",
  "world-history.ks3":
    "Synthetic guidance for an invented archive. Two fictional catalogues arrange coloured tokens in different orders. Compare their labels to explore the additional-information display.",
  "sculpture.ks3":
    "Synthetic guidance for a display made from invented objects: a folded amber ribbon, a striped paper sphere and a hollow green pyramid.",
};

const cdConnectors: Record<string, string> = {
  "british-history.ks3": "to",
  "world-history.ks3": "about",
  "sculpture.ks3": "how to",
  // Mixed connectors within a sub-strand, to exercise the combined statements
  "sources-and-evidence.ks3": "to",
  "sources-and-evidence.ks4": "about",
  "significance-and-perspective.ks3": "how to",
  "significance-and-perspective.ks4": "about",
};

const scdSupportingGuidance: Record<string, string> = {
  "british-history.ks3.sub-0":
    "Sample detail: the fictional museum gives its paper kite the label K-17.",
  "world-history.ks3.sub-0":
    "Sample detail: the invented archive places a blue token before an orange token.",
  "algorithms.ks2.sub-0":
    "Sample detail: a pretend sorting machine puts a triangle into tray A and a circle into tray B.",
};

const cdExamples: Record<string, string> = {
  "british-history.ks3":
    "Sample objects: a silver paper kite and a blue wooden star.",
  "world-history.ks3":
    "Sample labels: amber shelf, violet shelf and turquoise shelf.",
  "sculpture.ks3":
    "Sample objects: a folded amber ribbon and a striped paper sphere.",
};

const scdExamples: Record<string, string> = {
  "british-history.ks3.sub-0": "Sample label: K-17 on the fictional kite.",
  "world-history.ks3.sub-0": "Sample label: T-23 on the invented blue token.",
  "algorithms.ks2.sub-0": "Sample input: triangle, circle, triangle.",
};

const contentDescriptorDataFinal = contentDescriptorData.map((cd) => {
  const guidance = cdSupportingGuidance[cd.slug];
  const examples = cdExamples[cd.slug];
  // Defaults to "to" so sub-strands compose a realistic statement locally, matching real
  // data's connector coverage, unless a scenario above needs a specific mix to test.
  const connector = cdConnectors[cd.slug] ?? "to";
  return {
    ...cd,
    ...(guidance ? { supporting_guidance: guidance } : {}),
    ...(examples ? { examples } : {}),
    connector,
  };
});

const subContentDescriptorDataFinal = subContentDescriptorData.map((scd) => {
  const guidance = scdSupportingGuidance[scd.slug];
  const examples = scdExamples[scd.slug];
  return {
    ...scd,
    ...(guidance ? { supporting_guidance: guidance } : {}),
    ...(examples ? { examples } : {}),
  };
});

// ------------------------------------------------------------
// Store
// ------------------------------------------------------------

const allContentDescriptors: ContentDescriptor[] = [
  ...contentDescriptorDataFinal,
  ...vocabularyContentDescriptorData,
  ...phonemeContentDescriptorData,
];

const allSubContentDescriptors: SubContentDescriptor[] = [
  ...subContentDescriptorDataFinal,
  ...vocabularySubContentDescriptorData,
];

export const store = {
  subject: subjectData,
  subsubject: subSubjectData,
  strand: strandData,
  substrand: subStrandData,
  contentdescriptor: allContentDescriptors,
  subcontentdescriptor: allSubContentDescriptors,
  glossary: buildMockGlossary(subSubjectData),
} as const;
