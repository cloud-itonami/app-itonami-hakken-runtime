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
  description: "Common governed interface for cloud-itonami/app-itonami-hakken-runtime under ADR-2608130100 and ADR-0093.",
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

export const objBrandProduct = defineObject({
  apiName: "BrandProduct",
  displayName: "Brand Product",
  pluralDisplayName: "Brand Products",
  description: "A branded product entry in the catalog that serves as the reference side of the OEM matching process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    category: str(),
    brandName: str(),
    retailPriceYen: int(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOemCandidate = defineObject({
  apiName: "OemCandidate",
  displayName: "OEM Candidate",
  pluralDisplayName: "OEM Candidates",
  description: "An OEM (original equipment manufacturer) candidate row that is evaluated against brand products for sales-phase routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    unitCostYen: int(),
    qualityScore: dbl(),
    isApproved: bool(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesPhase = defineObject({
  apiName: "SalesPhase",
  displayName: "Sales Phase",
  pluralDisplayName: "Sales Phases",
  description: "A defined sales phase (e.g., launch, growth, clearance) that an OEM candidate can be promoted into.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    promotionThreshold: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineRun = defineObject({
  apiName: "PipelineRun",
  displayName: "Pipeline Run",
  pluralDisplayName: "Pipeline Runs",
  description: "A single execution of the hakken 8-stage decision pipeline, capturing the full state from input to output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    outputRowCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorNotification = defineObject({
  apiName: "OperatorNotification",
  displayName: "Operator Notification",
  pluralDisplayName: "Operator Notifications",
  description: "A notification record generated by the pipeline when an OEM candidate is approved or requires operator attention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageText: str(),
    severity: str(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPromotionRecord = defineObject({
  apiName: "PromotionRecord",
  displayName: "Promotion Record",
  pluralDisplayName: "Promotion Records",
  description: "A record of a single OEM candidate being promoted to a sales phase, produced by the phase_promotion pipeline stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    promotionScore: dbl(),
    promotedAt: ts(),
    isReversible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBrandProductHasOemCandidate = defineLink({
  apiName: "brandProductHasOemCandidate",
  one: {
    object: objBrandProduct,
    metadata: {
      apiName: "oemCandidates",
      displayName: "oemCandidates",
      pluralDisplayName: "oemCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOemCandidate,
    metadata: {
      apiName: "brandProduct",
      displayName: "brandProduct",
      pluralDisplayName: "brandProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOemCandidateRoutedToSalesPhase = defineLink({
  apiName: "oemCandidateRoutedToSalesPhase",
  one: {
    object: objOemCandidate,
    metadata: {
      apiName: "salesPhases",
      displayName: "salesPhases",
      pluralDisplayName: "salesPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesPhase,
    metadata: {
      apiName: "oemCandidate",
      displayName: "oemCandidate",
      pluralDisplayName: "oemCandidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineRunProducedPromotion = defineLink({
  apiName: "pipelineRunProducedPromotion",
  one: {
    object: objPipelineRun,
    metadata: {
      apiName: "promotionRecords",
      displayName: "promotionRecords",
      pluralDisplayName: "promotionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPromotionRecord,
    metadata: {
      apiName: "pipelineRun",
      displayName: "pipelineRun",
      pluralDisplayName: "pipelineRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineRunGeneratedNotification = defineLink({
  apiName: "pipelineRunGeneratedNotification",
  one: {
    object: objPipelineRun,
    metadata: {
      apiName: "notifications",
      displayName: "notifications",
      pluralDisplayName: "notifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorNotification,
    metadata: {
      apiName: "pipelineRun",
      displayName: "pipelineRun",
      pluralDisplayName: "pipelineRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPromotionRecordForOemCandidate = defineLink({
  apiName: "promotionRecordForOemCandidate",
  one: {
    object: objPromotionRecord,
    metadata: {
      apiName: "oemCandidates",
      displayName: "oemCandidates",
      pluralDisplayName: "oemCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOemCandidate,
    metadata: {
      apiName: "promotionRecord",
      displayName: "promotionRecord",
      pluralDisplayName: "promotionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDiscoverOemCandidates = defineCreateObjectAction({
  objectType: objOemCandidate,
  apiName: "discover-oem-candidates",
  displayName: "Discover OEM Candidates",
  description: "Initiates the discovery pipeline task for a given product category, matching brand products against OEM candidates across all 8 pipeline stages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    unitCostYen: reqInt(),
    qualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteToSalesPhase = defineCreateObjectAction({
  objectType: objPromotionRecord,
  apiName: "promote-to-sales-phase",
  displayName: "Promote to Sales Phase",
  description: "Executes the phase_promotion pipeline stage to promote qualifying OEM candidate rows into the next sales phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    promotionScore: reqDbl(),
    promotedAt: reqTs(),
    isReversible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeOperatorNotification = defineCreateObjectAction({
  objectType: objOperatorNotification,
  apiName: "acknowledge-operator-notification",
  displayName: "Acknowledge Notification",
  description: "Marks an operator notification as acknowledged, clearing it from the pending queue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageText: reqStr(),
    severity: reqStr(),
    isAcknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTrendScan = defineCreateObjectAction({
  objectType: objPipelineRun,
  apiName: "run-trend-scan",
  displayName: "Run Trend Scan",
  description: "Invokes the trend_scan pipeline stage for a specific set of product rows, producing trend analysis output state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCandidateQuality = defineCreateObjectAction({
  objectType: objOemCandidate,
  apiName: "evaluate-candidate-quality",
  displayName: "Evaluate Candidate Quality",
  description: "Triggers the quality_eval pipeline stage to compute and assign a quality score to an OEM candidate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    unitCostYen: reqInt(),
    qualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
