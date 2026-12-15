export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsukuru-aozora" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsukuru-aozora-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsukurumanufacturingontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsukuruAozora" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsukuru Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Tsukuru factory-direct ordering actor, covering production orders, manufacturers, quality inspections, process catalogs, and export-control screening within the Kotoba marketplace eco" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsukuru-manufacturing-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionOrder": "entityId",
  "Manufacturer": "entityId",
  "QualityInspection": "entityId",
  "ProcessCatalogEntry": "entityId",
  "ExportControlScreening": "entityId",
  "RunPackage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-production-order": {
    "objectType": "ProductionOrder",
    "primaryKey": "entityId"
  },
  "update-order-status": {
    "objectType": "ProductionOrder",
    "primaryKey": "entityId"
  },
  "submit-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "entityId"
  },
  "validate-run-package": {
    "objectType": "RunPackage",
    "primaryKey": "entityId"
  },
  "screen-export-control": {
    "objectType": "ExportControlScreening",
    "primaryKey": "entityId"
  },
  "register-manufacturer": {
    "objectType": "Manufacturer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
