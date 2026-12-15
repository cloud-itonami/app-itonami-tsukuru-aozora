import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateRunPackage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isValidated: {
      displayName: 'IsValidated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    packageVersion: {
      displayName: 'PackageVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preparedAt: {
      displayName: 'PreparedAt';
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
    validatedAt: {
      displayName: 'ValidatedAt';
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
    validationErrors: {
      displayName: 'ValidationErrors';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Runs validation checks on a prepared run package, updating the isValidated flag and recording any validation errors found.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValidated: ActionParam.PrimitiveType<'boolean'>;

    readonly packageVersion: ActionParam.PrimitiveType<'string'>;

    readonly preparedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationErrors: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs validation checks on a prepared run package, updating the isValidated flag and recording any validation errors found.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateRunPackage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateRunPackage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs validation checks on a prepared run package, updating the isValidated flag and recording any validation errors found.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isValidated
 * @param {ActionParam.PrimitiveType<"string">} packageVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [preparedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} validationErrors
 */
export interface validateRunPackage extends ActionDefinition<validateRunPackage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateRunPackage';
    description: 'Runs validation checks on a prepared run package, updating the isValidated flag and recording any validation errors found.';
    displayName: 'Validate Run Package';
    modifiedEntities: {
      RunPackage: {
        created: true;
        modified: false;
      };
    };
    parameters: validateRunPackage.ParamsDefinition;
    rid: 'ri.action.validate-run-package';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-run-package';

    signatures: validateRunPackage.Signatures;
  };
  apiName: 'validateRunPackage';
  type: 'action';
  unsanitizedApiName: 'validate-run-package';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateRunPackage: validateRunPackage = {
  apiName: 'validateRunPackage',
  type: 'action',
  unsanitizedApiName: 'validate-run-package',
  osdkMetadata: $osdkMetadata,
};
