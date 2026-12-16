import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objManufacturer = defineObject({
  apiName: "Manufacturer",
  displayName: "Manufacturer",
  pluralDisplayName: "Manufacturers",
  description: "A registered manufacturing entity in the Tsukuru marketplace, identified by a DID and capable of fulfilling production orders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    registrationDate: ts(),
    active: bool(),
    capacityUnits: int(),
    certificationLevel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionOrder = defineObject({
  apiName: "ProductionOrder",
  displayName: "Production Order",
  pluralDisplayName: "Production Orders",
  description: "A factory-direct order placed through the Tsukuru actor, tracking lifecycle from creation through fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    status: str(),
    quantity: int(),
    estimatedLeadTimeDays: int(),
    exportControlled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A quality inspection record submitted against a production order, capturing pass/fail results and defect details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    result: str(),
    defectCount: int(),
    inspectedAt: ts(),
    passed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFactory = defineObject({
  apiName: "Factory",
  displayName: "Factory",
  pluralDisplayName: "Factorys",
  description: "A physical manufacturing facility registered in the factory registry, associated with one or more manufacturers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    locationCode: str(),
    registeredAt: ts(),
    operational: bool(),
    automationCoverage: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportControlScreening = defineObject({
  apiName: "ExportControlScreening",
  displayName: "Export Control Screening",
  pluralDisplayName: "Export Control Screenings",
  description: "An export control screening record that determines whether a production order or manufacturer is permitted for international trade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningResult: str(),
    screenedAt: ts(),
    hsClassificationCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionProgress = defineObject({
  apiName: "ProductionProgress",
  displayName: "Production Progress",
  pluralDisplayName: "Production Progresses",
  description: "A milestone or progress report recorded against a production order, tracking manufacturing execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    milestone: str(),
    reportedAt: ts(),
    completionPercent: dbl(),
    verified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManufacturesOrder = defineLink({
  apiName: "manufacturesOrder",
  one: {
    object: objManufacturer,
    metadata: {
      apiName: "productionOrders",
      displayName: "productionOrders",
      pluralDisplayName: "productionOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionOrder,
    metadata: {
      apiName: "manufacturingManufacturer",
      displayName: "manufacturingManufacturer",
      pluralDisplayName: "manufacturingManufacturer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectsOrder = defineLink({
  apiName: "inspectsOrder",
  one: {
    object: objQualityInspection,
    metadata: {
      apiName: "inspectedOrders",
      displayName: "inspectedOrders",
      pluralDisplayName: "inspectedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionOrder,
    metadata: {
      apiName: "inspectionRecord",
      displayName: "inspectionRecord",
      pluralDisplayName: "inspectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatesFactory = defineLink({
  apiName: "operatesFactory",
  one: {
    object: objManufacturer,
    metadata: {
      apiName: "factories",
      displayName: "factories",
      pluralDisplayName: "factories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactory,
    metadata: {
      apiName: "operatingManufacturer",
      displayName: "operatingManufacturer",
      pluralDisplayName: "operatingManufacturer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreensOrder = defineLink({
  apiName: "screensOrder",
  one: {
    object: objExportControlScreening,
    metadata: {
      apiName: "screenedOrders",
      displayName: "screenedOrders",
      pluralDisplayName: "screenedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionOrder,
    metadata: {
      apiName: "screeningRecord",
      displayName: "screeningRecord",
      pluralDisplayName: "screeningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksProgress = defineLink({
  apiName: "tracksProgress",
  one: {
    object: objProductionProgress,
    metadata: {
      apiName: "progressRecords",
      displayName: "progressRecords",
      pluralDisplayName: "progressRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionOrder,
    metadata: {
      apiName: "trackedOrder",
      displayName: "trackedOrder",
      pluralDisplayName: "trackedOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsukuruManufacturingOrchestrationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsukuruManufacturingOrchestrationGovernedRecords",
      displayName: "tsukuruManufacturingOrchestrationGovernedRecords",
      pluralDisplayName: "tsukuruManufacturingOrchestrationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturer,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tsukuruManufacturingOrchestrationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsukuruManufacturingOrchestrationDomainItems",
      displayName: "tsukuruManufacturingOrchestrationDomainItems",
      pluralDisplayName: "tsukuruManufacturingOrchestrationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturer,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterManufacturer = defineCreateObjectAction({
  objectType: objManufacturer,
  apiName: "register-manufacturer",
  displayName: "Register Manufacturer",
  description: "Registers a new manufacturer entity in the Tsukuru marketplace registry with DID-based identity and initial capacity configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    registrationDate: reqTs(),
    active: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateProductionOrder = defineCreateObjectAction({
  objectType: objProductionOrder,
  apiName: "create-production-order",
  displayName: "Create Production Order",
  description: "Creates a new factory-direct production order, estimating lead time and determining export control requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    status: reqStr(),
    quantity: reqInt(),
    estimatedLeadTimeDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateOrderStatus = defineCreateObjectAction({
  objectType: objProductionOrder,
  apiName: "update-order-status",
  displayName: "Update Order Status",
  description: "Transitions a production order to a new lifecycle status, enforcing valid state machine transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    status: reqStr(),
    quantity: reqInt(),
    estimatedLeadTimeDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "submit-quality-inspection",
  displayName: "Submit Quality Inspection",
  description: "Records a quality inspection result against a production order, capturing defect counts and pass/fail determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    result: reqStr(),
    defectCount: reqInt(),
    inspectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenExportControl = defineCreateObjectAction({
  objectType: objExportControlScreening,
  apiName: "screen-export-control",
  displayName: "Screen Export Control",
  description: "Performs export control screening on a production order or manufacturer, checking against denied-party lists and HS classifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningResult: reqStr(),
    screenedAt: reqTs(),
    hsClassificationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportProductionMilestone = defineCreateObjectAction({
  objectType: objProductionProgress,
  apiName: "report-production-milestone",
  displayName: "Report Production Milestone",
  description: "Reports a manufacturing milestone against an active production order, updating completion tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    milestone: reqStr(),
    reportedAt: reqTs(),
    completionPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
