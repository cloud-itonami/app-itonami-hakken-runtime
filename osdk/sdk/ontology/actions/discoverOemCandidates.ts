import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace discoverOemCandidates {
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    qualityScore: {
      displayName: 'QualityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCostYen: {
      displayName: 'UnitCostYen';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Initiates the discovery pipeline task for a given product category, matching brand products against OEM candidates across all 8 pipeline stages.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly qualityScore: ActionParam.PrimitiveType<'double'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly unitCostYen: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the discovery pipeline task for a given product category, matching brand products against OEM candidates across all 8 pipeline stages.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: discoverOemCandidates.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<discoverOemCandidates.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the discovery pipeline task for a given product category, matching brand products against OEM candidates across all 8 pipeline stages.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} qualityScore
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"integer">} unitCostYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface discoverOemCandidates extends ActionDefinition<discoverOemCandidates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'discoverOemCandidates';
    description: 'Initiates the discovery pipeline task for a given product category, matching brand products against OEM candidates across all 8 pipeline stages.';
    displayName: 'Discover OEM Candidates';
    modifiedEntities: {
      OemCandidate: {
        created: true;
        modified: false;
      };
    };
    parameters: discoverOemCandidates.ParamsDefinition;
    rid: 'ri.action.discover-oem-candidates';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'discover-oem-candidates';

    signatures: discoverOemCandidates.Signatures;
  };
  apiName: 'discoverOemCandidates';
  type: 'action';
  unsanitizedApiName: 'discover-oem-candidates';
  osdkMetadata: typeof $osdkMetadata;
}

export const discoverOemCandidates: discoverOemCandidates = {
  apiName: 'discoverOemCandidates',
  type: 'action',
  unsanitizedApiName: 'discover-oem-candidates',
  osdkMetadata: $osdkMetadata,
};
