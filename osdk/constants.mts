export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1073" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-107-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chocopsconfectionerymanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1073" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cocoa & Chocolate Confectionery Manufacturing Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of cocoa/chocolate/sugar-confectionery plant operations from raw-material intake through finished-product logistics, governed by an independent Chocolat" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chocops-confectionery-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RawMaterialIntake": "intakeId",
  "ProcessPhase": "phaseId",
  "FinishedProductBatch": "batchId",
  "GovernorDecision": "decisionId",
  "AdvisorRecommendation": "recommendationId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-raw-material-intake": {
    "objectType": "RawMaterialIntake",
    "primaryKey": "intakeId"
  },
  "initiate-process-phase": {
    "objectType": "ProcessPhase",
    "primaryKey": "phaseId"
  },
  "submit-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "generate-advisor-recommendation": {
    "objectType": "AdvisorRecommendation",
    "primaryKey": "recommendationId"
  },
  "finalize-finished-product-batch": {
    "objectType": "FinishedProductBatch",
    "primaryKey": "batchId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
