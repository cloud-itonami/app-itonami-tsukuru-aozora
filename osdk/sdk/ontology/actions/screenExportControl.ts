import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenExportControl {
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
    hsCode: {
      displayName: 'HsCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDenied: {
      displayName: 'IsDenied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screenedAt: {
      displayName: 'ScreenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Performs an export-control screening on a run package item, checking HS classification against denied-party lists and recording the result.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hsCode: ActionParam.PrimitiveType<'string'>;

    readonly isDenied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screenedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs an export-control screening on a run package item, checking HS classification against denied-party lists and recording the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenExportControl.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenExportControl.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs an export-control screening on a run package item, checking HS classification against denied-party lists and recording the result.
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
 * @param {ActionParam.PrimitiveType<"string">} hsCode
 * @param {ActionParam.PrimitiveType<"boolean">} [isDenied]
 * @param {ActionParam.PrimitiveType<"timestamp">} screenedAt
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenExportControl extends ActionDefinition<screenExportControl.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenExportControl';
    description: 'Performs an export-control screening on a run package item, checking HS classification against denied-party lists and recording the result.';
    displayName: 'Screen Export Control';
    modifiedEntities: {
      ExportControlScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: screenExportControl.ParamsDefinition;
    rid: 'ri.action.screen-export-control';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-export-control';

    signatures: screenExportControl.Signatures;
  };
  apiName: 'screenExportControl';
  type: 'action';
  unsanitizedApiName: 'screen-export-control';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenExportControl: screenExportControl = {
  apiName: 'screenExportControl',
  type: 'action',
  unsanitizedApiName: 'screen-export-control',
  osdkMetadata: $osdkMetadata,
};
