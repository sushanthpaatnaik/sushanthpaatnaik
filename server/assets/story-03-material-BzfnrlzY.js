const stageMeta = {
  Commercial: { label: "Field-Deployed", sub: "Manufacturing · Market", tone: "Stage I" },
  Pilot: { label: "Plant & Field Pilots", sub: "Validation · Scale-up", tone: "Stage II" },
  "R&D": { label: "R&D · Bench", sub: "Formulation · Prototyping", tone: "Stage III" }
};
const stageExplainer = {
  Commercial: "In active manufacturing, sold, or deployed in the field.",
  Pilot: "Undergoing plant-scale or field trials ahead of commercial rollout.",
  "R&D": "Laboratory bench stage: formulation and prototyping, not yet field- or plant-tested."
};
const evidenceGroups = [
  {
    heading: "Patent-associated",
    examples: [
      "Patent · Field-deployed",
      "Patent · Retail",
      "Patent · Industrial",
      "Patent · Cell trials",
      "Patent · Fleet trial"
    ],
    explainer: "A patent filing exists for the underlying technology. The word after · describes where the product itself currently stands (already in field deployment, sold at retail, running on an industrial line, or in cell/fleet trials), not the patent's own grant status. Per-technology filing stage (filed, pending, or granted) is tracked internally; ask via Engage for specifics on a given technology.",
    stage: "Commercial"
  },
  {
    heading: "Pilot validation",
    examples: [
      "Plant pilot",
      "Field pilot",
      "Industrial pilot",
      "Membrane trial",
      "Prototype field-trial",
      "Composite pilot",
      "Stack pilot"
    ],
    explainer: "The technology has moved beyond the lab bench into a live pilot: at a partner's plant, in the field, on an industrial line, or as a working membrane, prototype or stack under real operating conditions. It has not yet reached full commercial deployment.",
    stage: "Pilot"
  },
  {
    heading: "Novelty claim",
    examples: ["World-first system"],
    explainer: "Describes technical novelty, a first-of-its-kind system, not maturity. Read it alongside the item's own Stage label: a “world-first” can still be at Pilot, not yet Commercial.",
    stage: "Pilot"
  },
  {
    heading: "R&D / bench",
    examples: ["R&D · Bench", "R&D · Compound"],
    explainer: "Still at laboratory bench stage: formulation, synthesis, or compound development. Not yet validated in a pilot, plant, or field setting.",
    stage: "R&D"
  }
];
const backdrop = "/assets/story-03-material-CCEO7L7y.webp";
export {
  stageExplainer as a,
  backdrop as b,
  evidenceGroups as e,
  stageMeta as s
};