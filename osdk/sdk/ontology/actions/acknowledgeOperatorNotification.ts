import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeOperatorNotification {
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
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    messageText: {
      displayName: 'MessageText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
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
   * Marks an operator notification as acknowledged, clearing it from the pending queue.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged: ActionParam.PrimitiveType<'boolean'>;

    readonly messageText: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an operator notification as acknowledged, clearing it from the pending queue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeOperatorNotification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeOperatorNotification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an operator notification as acknowledged, clearing it from the pending queue.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isAcknowledged
 * @param {ActionParam.PrimitiveType<"string">} messageText
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeOperatorNotification extends ActionDefinition<acknowledgeOperatorNotification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeOperatorNotification';
    description: 'Marks an operator notification as acknowledged, clearing it from the pending queue.';
    displayName: 'Acknowledge Notification';
    modifiedEntities: {
      OperatorNotification: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeOperatorNotification.ParamsDefinition;
    rid: 'ri.action.acknowledge-operator-notification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-operator-notification';

    signatures: acknowledgeOperatorNotification.Signatures;
  };
  apiName: 'acknowledgeOperatorNotification';
  type: 'action';
  unsanitizedApiName: 'acknowledge-operator-notification';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeOperatorNotification: acknowledgeOperatorNotification = {
  apiName: 'acknowledgeOperatorNotification',
  type: 'action',
  unsanitizedApiName: 'acknowledge-operator-notification',
  osdkMetadata: $osdkMetadata,
};
