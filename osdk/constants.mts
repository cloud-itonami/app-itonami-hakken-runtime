export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hakken-runtime" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hakken-runtime-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hakkenoemsalesphase" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHakkenRuntime" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hakken OEM Sales-Phase Decision Runtime" as const;
export const ONTOLOGY_SUMMARY = "Ontology for matching brand products against OEM candidates and routing them through sales-phase promotion decisions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hakkenOemSalesPhaseToRepositoryAnchor",
    "fromObject": "BrandProduct",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hakkenOemSalesPhaseToCanonicalParent",
    "fromObject": "BrandProduct",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/hakken-oem-sales-phase-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BrandProduct": "entityId",
  "OemCandidate": "entityId",
  "SalesPhase": "entityId",
  "PromotionRecord": "entityId",
  "PipelineRun": "entityId",
  "OperatorNotification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "discover-oem-candidates": {
    "objectType": "OemCandidate",
    "primaryKey": "entityId"
  },
  "evaluate-candidate-quality": {
    "objectType": "OemCandidate",
    "primaryKey": "entityId"
  },
  "promote-to-sales-phase": {
    "objectType": "PromotionRecord",
    "primaryKey": "entityId"
  },
  "run-trend-scan": {
    "objectType": "PipelineRun",
    "primaryKey": "entityId"
  },
  "acknowledge-operator-notification": {
    "objectType": "OperatorNotification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
