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
  description: "Common governed interface for cloud-itonami/app-itonami-tsukuru-aozora under ADR-2608130100 and ADR-0093.",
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

export const objProductionOrder = defineObject({
  apiName: "ProductionOrder",
  displayName: "Production Order",
  pluralDisplayName: "Production Orders",
  description: "A manufacturing order placed through the Tsukuru actor for a specific product run, tracking lifecycle from creation to completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    status: str(),
    quantity: int(),
    estimatedLeadTimeDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturer = defineObject({
  apiName: "Manufacturer",
  displayName: "Manufacturer",
  pluralDisplayName: "Manufacturers",
  description: "A registered manufacturing entity in the Tsukuru marketplace, capable of producing cataloged products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manufacturerName: str(),
    countryCode: str(),
    certificationLevel: str(),
    activeCapacity: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
    inspectionResult: str(),
    defectCount: int(),
    defectRate: dbl(),
    inspectedAt: ts(),
    inspectorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessCatalogEntry = defineObject({
  apiName: "ProcessCatalogEntry",
  displayName: "Process Catalog Entry",
  pluralDisplayName: "Process Catalog Entrys",
  description: "A cataloged manufacturing process step with automation coverage metadata, used to plan production runs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processCode: str(),
    processName: str(),
    automationCoverage: dbl(),
    catalogVersion: str(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportControlScreening = defineObject({
  apiName: "ExportControlScreening",
  displayName: "Export Control Screening",
  pluralDisplayName: "Export Control Screenings",
  description: "An export-control screening record that determines whether a production order or component is subject to trade restrictions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningResult: str(),
    hsCode: str(),
    screenedAt: ts(),
    isDenied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRunPackage = defineObject({
  apiName: "RunPackage",
  displayName: "Run Package",
  pluralDisplayName: "Run Packages",
  description: "A validated package of process steps, manufacturer assignments, and quality gates assembled for a production run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageVersion: str(),
    isValidated: bool(),
    validationErrors: int(),
    preparedAt: ts(),
    validatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderAssignedToManufacturer = defineLink({
  apiName: "orderAssignedToManufacturer",
  one: {
    object: objProductionOrder,
    metadata: {
      apiName: "assignedOrders",
      displayName: "assignedOrders",
      pluralDisplayName: "assignedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturer,
    metadata: {
      apiName: "orderRecords",
      displayName: "orderRecords",
      pluralDisplayName: "orderRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasInspection = defineLink({
  apiName: "orderHasInspection",
  one: {
    object: objProductionOrder,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunPackageReferencesProcess = defineLink({
  apiName: "runPackageReferencesProcess",
  one: {
    object: objRunPackage,
    metadata: {
      apiName: "referencedProcesses",
      displayName: "referencedProcesses",
      pluralDisplayName: "referencedProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessCatalogEntry,
    metadata: {
      apiName: "referencingPackages",
      displayName: "referencingPackages",
      pluralDisplayName: "referencingPackages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunPackageScreenedForExport = defineLink({
  apiName: "runPackageScreenedForExport",
  one: {
    object: objRunPackage,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportControlScreening,
    metadata: {
      apiName: "parentPackage",
      displayName: "parentPackage",
      pluralDisplayName: "parentPackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManufacturerOperatesProcess = defineLink({
  apiName: "manufacturerOperatesProcess",
  one: {
    object: objManufacturer,
    metadata: {
      apiName: "operatedProcesses",
      displayName: "operatedProcesses",
      pluralDisplayName: "operatedProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessCatalogEntry,
    metadata: {
      apiName: "operatingManufacturers",
      displayName: "operatingManufacturers",
      pluralDisplayName: "operatingManufacturers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateProductionOrder = defineCreateObjectAction({
  objectType: objProductionOrder,
  apiName: "create-production-order",
  displayName: "Create Production Order",
  description: "Creates a new production order with initial status 'created', assigns quantity and estimated lead time, and records the creation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    status: reqStr(),
    quantity: reqInt(),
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
  description: "Transitions a production order to a new lifecycle status (in-progress, completed, or cancelled) and updates the modification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    status: reqStr(),
    quantity: reqInt(),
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
  description: "Records a quality inspection result against a production order, capturing pass/fail outcome, defect count, and defect rate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionResult: reqStr(),
    defectCount: reqInt(),
    defectRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateRunPackage = defineCreateObjectAction({
  objectType: objRunPackage,
  apiName: "validate-run-package",
  displayName: "Validate Run Package",
  description: "Runs validation checks on a prepared run package, updating the isValidated flag and recording any validation errors found.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    packageVersion: reqStr(),
    isValidated: reqBool(),
    validationErrors: reqInt(),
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
  description: "Performs an export-control screening on a run package item, checking HS classification against denied-party lists and recording the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningResult: reqStr(),
    hsCode: reqStr(),
    screenedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterManufacturer = defineCreateObjectAction({
  objectType: objManufacturer,
  apiName: "register-manufacturer",
  displayName: "Register Manufacturer",
  description: "Registers a new manufacturing entity in the marketplace with its name, country, certification level, and initial capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manufacturerName: reqStr(),
    countryCode: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
