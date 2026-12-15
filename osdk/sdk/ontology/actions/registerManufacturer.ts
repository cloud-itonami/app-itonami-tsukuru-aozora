import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerManufacturer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeCapacity: {
      displayName: 'ActiveCapacity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manufacturerName: {
      displayName: 'ManufacturerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new manufacturing entity in the marketplace with its name, country, certification level, and initial capacity.
   */
  export interface Params {
    readonly activeCapacity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manufacturerName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new manufacturing entity in the marketplace with its name, country, certification level, and initial capacity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerManufacturer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerManufacturer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new manufacturing entity in the marketplace with its name, country, certification level, and initial capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeCapacity]
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manufacturerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerManufacturer extends ActionDefinition<registerManufacturer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerManufacturer';
    description: 'Registers a new manufacturing entity in the marketplace with its name, country, certification level, and initial capacity.';
    displayName: 'Register Manufacturer';
    modifiedEntities: {
      Manufacturer: {
        created: true;
        modified: false;
      };
    };
    parameters: registerManufacturer.ParamsDefinition;
    rid: 'ri.action.register-manufacturer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-manufacturer';

    signatures: registerManufacturer.Signatures;
  };
  apiName: 'registerManufacturer';
  type: 'action';
  unsanitizedApiName: 'register-manufacturer';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerManufacturer: registerManufacturer = {
  apiName: 'registerManufacturer',
  type: 'action',
  unsanitizedApiName: 'register-manufacturer',
  osdkMetadata: $osdkMetadata,
};
