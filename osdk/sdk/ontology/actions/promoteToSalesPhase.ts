import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteToSalesPhase {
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
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    promotedAt: {
      displayName: 'PromotedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    promotionScore: {
      displayName: 'PromotionScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Executes the phase_promotion pipeline stage to promote qualifying OEM candidate rows into the next sales phase.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible: ActionParam.PrimitiveType<'boolean'>;

    readonly promotedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly promotionScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the phase_promotion pipeline stage to promote qualifying OEM candidate rows into the next sales phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteToSalesPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteToSalesPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the phase_promotion pipeline stage to promote qualifying OEM candidate rows into the next sales phase.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isReversible
 * @param {ActionParam.PrimitiveType<"timestamp">} promotedAt
 * @param {ActionParam.PrimitiveType<"double">} promotionScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteToSalesPhase extends ActionDefinition<promoteToSalesPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteToSalesPhase';
    description: 'Executes the phase_promotion pipeline stage to promote qualifying OEM candidate rows into the next sales phase.';
    displayName: 'Promote to Sales Phase';
    modifiedEntities: {
      PromotionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteToSalesPhase.ParamsDefinition;
    rid: 'ri.action.promote-to-sales-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-to-sales-phase';

    signatures: promoteToSalesPhase.Signatures;
  };
  apiName: 'promoteToSalesPhase';
  type: 'action';
  unsanitizedApiName: 'promote-to-sales-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteToSalesPhase: promoteToSalesPhase = {
  apiName: 'promoteToSalesPhase',
  type: 'action',
  unsanitizedApiName: 'promote-to-sales-phase',
  osdkMetadata: $osdkMetadata,
};
