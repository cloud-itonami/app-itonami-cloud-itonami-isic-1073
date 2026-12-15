import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1073 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRawMaterialIntake = defineObject({
  apiName: "RawMaterialIntake",
  displayName: "Raw Material Intake",
  pluralDisplayName: "Raw Material Intakes",
  description: "A record of cocoa-bean, sugar, or other raw-material delivery to the confectionery plant, including origin, grade, and inspection results.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    materialType: str(),
    originRegion: str(),
    gradeClassification: str(),
    weightKg: dbl(),
    moisturePercent: dbl(),
    cadmiumPpm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessPhase = defineObject({
  apiName: "ProcessPhase",
  displayName: "Process Phase",
  pluralDisplayName: "Process Phases",
  description: "A discrete manufacturing phase (roasting, winnowing, conching, tempering, molding) with its parameters, duration, and completion status.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    processTemperatureC: dbl(),
    durationMinutes: int(),
    particleSizeMicron: dbl(),
    viscosityPaS: dbl(),
    cocoaContentPercent: dbl(),
    intakeId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedProductBatch = defineObject({
  apiName: "FinishedProductBatch",
  displayName: "Finished Product Batch",
  pluralDisplayName: "Finished Product Batchs",
  description: "A completed batch of confectionery product ready for packaging and logistics, with full traceability and compliance attributes.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productType: str(),
    totalWeightKg: dbl(),
    allergenLabel: str(),
    shelfLifeDays: int(),
    productionDate: ts(),
    complianceStatus: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An independent decision record from the Chocolate Governor enforcing compliance, quality, and safety rules on manufacturing operations.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    governorRuleId: str(),
    confidenceScore: dbl(),
    decisionTimestamp: ts(),
    auditLedgerHash: str(),
    decisionFinalized: bool(),
    recommendationId: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorRecommendation = defineObject({
  apiName: "AdvisorRecommendation",
  displayName: "Advisor Recommendation",
  pluralDisplayName: "Advisor Recommendations",
  description: "A sealed LLM advisor recommendation for process optimization, quality improvement, or compliance guidance within the confectionery manufacturing pipeline.",
  primaryKeyPropertyApiName: "recommendationId",
  titlePropertyApiName: "recommendationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recommendationId: str(),
    recommendationCategory: str(),
    targetPhase: str(),
    confidenceLevel: dbl(),
    recommendationTimestamp: ts(),
    adopted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger capturing state transitions, decisions, and actions in the manufacturing coordination pipeline.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorIdentity: str(),
    entryTimestamp: ts(),
    previousHash: str(),
    entryHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeFeedsPhase = defineLink({
  apiName: "intakeFeedsPhase",
  one: {
    object: objRawMaterialIntake,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhase,
    metadata: {
      apiName: "sourceIntakes",
      displayName: "sourceIntakes",
      pluralDisplayName: "sourceIntakes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkPhaseProducesBatch = defineLink({
  apiName: "phaseProducesBatch",
  one: {
    object: objProcessPhase,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedProductBatch,
    metadata: {
      apiName: "sourcePhases",
      displayName: "sourcePhases",
      pluralDisplayName: "sourcePhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkGovernorReviewsDecision = defineLink({
  apiName: "governorReviewsDecision",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessPhase,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkAdvisorInfluencesGovernor = defineLink({
  apiName: "advisorInfluencesGovernor",
  one: {
    object: objAdvisorRecommendation,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "recommendations",
      displayName: "recommendations",
      pluralDisplayName: "recommendations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recommendationId",
});

export const linkLedgerRecordsEvent = defineLink({
  apiName: "ledgerRecordsEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionRegisterRawMaterialIntake = defineCreateObjectAction({
  objectType: objRawMaterialIntake,
  apiName: "register-raw-material-intake",
  displayName: "Register Raw Material Intake",
  description: "Register a new raw material delivery (cocoa-bean, sugar, or other) with inspection results and quality grading.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    materialType: reqStr(),
    originRegion: reqStr(),
    gradeClassification: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProcessPhase = defineCreateObjectAction({
  objectType: objProcessPhase,
  apiName: "initiate-process-phase",
  displayName: "Initiate Process Phase",
  description: "Start a manufacturing phase (roasting, winnowing, conching, tempering, or molding) with specified process parameters.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    processTemperatureC: reqDbl(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "submit-governor-decision",
  displayName: "Submit Governor Decision",
  description: "Record an independent Chocolate Governor decision (approve, hold, reject, or request-approval) on a manufacturing operation.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    governorRuleId: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisorRecommendation = defineCreateObjectAction({
  objectType: objAdvisorRecommendation,
  apiName: "generate-advisor-recommendation",
  displayName: "Generate Advisor Recommendation",
  description: "Produce a sealed LLM advisor recommendation for process optimization, quality improvement, or compliance guidance.",
  status: "active",
  parameterConfiguration: {
    recommendationId: reqStr(),
    recommendationCategory: reqStr(),
    targetPhase: reqStr(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeFinishedProductBatch = defineCreateObjectAction({
  objectType: objFinishedProductBatch,
  apiName: "finalize-finished-product-batch",
  displayName: "Finalize Finished Product Batch",
  description: "Mark a finished product batch as compliance-verified and logistics-ready with full allergen labeling.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productType: reqStr(),
    totalWeightKg: reqDbl(),
    allergenLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the append-only audit ledger capturing a state transition or decision.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    entryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
