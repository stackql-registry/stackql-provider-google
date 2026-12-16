--- 
title: access_approval_settings
hide_title: false
hide_table_of_contents: false
keywords:
  - access_approval_settings
  - accessapproval
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the access_approval_settings resource in the google accessapproval service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>access_approval_settings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="access_approval_settings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.accessapproval.access_approval_settings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_get_access_approval_settings"
    values={[
        { label: 'folders_get_access_approval_settings', value: 'folders_get_access_approval_settings' },
        { label: 'organizations_get_access_approval_settings', value: 'organizations_get_access_approval_settings' },
        { label: 'projects_get_access_approval_settings', value: 'projects_get_access_approval_settings' }
    ]}
>
<TabItem value="folders_get_access_approval_settings">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the settings. Format is one of: * "projects/&#123;project&#125;/accessApprovalSettings" * "folders/&#123;folder&#125;/accessApprovalSettings" * "organizations/&#123;organization&#125;/accessApprovalSettings"</td>
</tr>
<tr>
    <td><CopyableCode code="activeKeyVersion" /></td>
    <td><code>string</code></td>
    <td>The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.</td>
</tr>
<tr>
    <td><CopyableCode code="ancestorHasActiveKeyVersion" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).</td>
</tr>
<tr>
    <td><CopyableCode code="ancestorsEnrolledServices" /></td>
    <td><code>array</code></td>
    <td>Output only. Field to differentiate ancestor enrolled services from locally enrolled services.</td>
</tr>
<tr>
    <td><CopyableCode code="approvalPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Policy configuration for Access Approval that sets the operating mode. The available policies are Transparency, Streamlined Support, and Approval Required. (id: CustomerApprovalApprovalPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveApprovalPolicy" /></td>
    <td><code>object</code></td>
    <td>Output only. Effective policy applied for Access Approval, inclusive of inheritance. (id: CustomerApprovalApprovalPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="enrolledAncestor" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).</td>
</tr>
<tr>
    <td><CopyableCode code="enrolledServices" /></td>
    <td><code>array</code></td>
    <td>A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded.</td>
</tr>
<tr>
    <td><CopyableCode code="invalidKeyVersion" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.</td>
</tr>
<tr>
    <td><CopyableCode code="notificationEmails" /></td>
    <td><code>array</code></td>
    <td>A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.</td>
</tr>
<tr>
    <td><CopyableCode code="notificationPubsubTopic" /></td>
    <td><code>string</code></td>
    <td>Optional. A pubsub topic that notifications relating to access approval are published to. Notifications include pre-approved accesses.</td>
</tr>
<tr>
    <td><CopyableCode code="preferNoBroadApprovalRequests" /></td>
    <td><code>boolean</code></td>
    <td>This field is used to set a preference for granularity of an access approval request. If true, Google personnel will be asked to send resource-level requests when possible. If false, Google personnel will be asked to send requests at the project level.</td>
</tr>
<tr>
    <td><CopyableCode code="preferredRequestExpirationDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Set the default access approval request expiration time. This value is able to be set directly by the customer at the time of approval, overriding this suggested value. We recommend setting this value to 30 days.</td>
</tr>
<tr>
    <td><CopyableCode code="requestScopeMaxWidthPreference" /></td>
    <td><code>string</code></td>
    <td>Optional. A setting that indicates the maximum scope of an Access Approval request: either organization, folder, or project. Google administrators will be asked to send requests no broader than the configured scope. (REQUEST_SCOPE_MAX_WIDTH_PREFERENCE_UNSPECIFIED, ORGANIZATION, FOLDER, PROJECT)</td>
</tr>
<tr>
    <td><CopyableCode code="requireCustomerVisibleJustification" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When enabled, Google will only be able to send approval requests for access reasons with a customer accessible case ID in the reason detail. Also known as "Require customer initiated support case justification"</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_get_access_approval_settings">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the settings. Format is one of: * "projects/&#123;project&#125;/accessApprovalSettings" * "folders/&#123;folder&#125;/accessApprovalSettings" * "organizations/&#123;organization&#125;/accessApprovalSettings"</td>
</tr>
<tr>
    <td><CopyableCode code="activeKeyVersion" /></td>
    <td><code>string</code></td>
    <td>The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.</td>
</tr>
<tr>
    <td><CopyableCode code="ancestorHasActiveKeyVersion" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).</td>
</tr>
<tr>
    <td><CopyableCode code="ancestorsEnrolledServices" /></td>
    <td><code>array</code></td>
    <td>Output only. Field to differentiate ancestor enrolled services from locally enrolled services.</td>
</tr>
<tr>
    <td><CopyableCode code="approvalPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Policy configuration for Access Approval that sets the operating mode. The available policies are Transparency, Streamlined Support, and Approval Required. (id: CustomerApprovalApprovalPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveApprovalPolicy" /></td>
    <td><code>object</code></td>
    <td>Output only. Effective policy applied for Access Approval, inclusive of inheritance. (id: CustomerApprovalApprovalPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="enrolledAncestor" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).</td>
</tr>
<tr>
    <td><CopyableCode code="enrolledServices" /></td>
    <td><code>array</code></td>
    <td>A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded.</td>
</tr>
<tr>
    <td><CopyableCode code="invalidKeyVersion" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.</td>
</tr>
<tr>
    <td><CopyableCode code="notificationEmails" /></td>
    <td><code>array</code></td>
    <td>A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.</td>
</tr>
<tr>
    <td><CopyableCode code="notificationPubsubTopic" /></td>
    <td><code>string</code></td>
    <td>Optional. A pubsub topic that notifications relating to access approval are published to. Notifications include pre-approved accesses.</td>
</tr>
<tr>
    <td><CopyableCode code="preferNoBroadApprovalRequests" /></td>
    <td><code>boolean</code></td>
    <td>This field is used to set a preference for granularity of an access approval request. If true, Google personnel will be asked to send resource-level requests when possible. If false, Google personnel will be asked to send requests at the project level.</td>
</tr>
<tr>
    <td><CopyableCode code="preferredRequestExpirationDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Set the default access approval request expiration time. This value is able to be set directly by the customer at the time of approval, overriding this suggested value. We recommend setting this value to 30 days.</td>
</tr>
<tr>
    <td><CopyableCode code="requestScopeMaxWidthPreference" /></td>
    <td><code>string</code></td>
    <td>Optional. A setting that indicates the maximum scope of an Access Approval request: either organization, folder, or project. Google administrators will be asked to send requests no broader than the configured scope. (REQUEST_SCOPE_MAX_WIDTH_PREFERENCE_UNSPECIFIED, ORGANIZATION, FOLDER, PROJECT)</td>
</tr>
<tr>
    <td><CopyableCode code="requireCustomerVisibleJustification" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When enabled, Google will only be able to send approval requests for access reasons with a customer accessible case ID in the reason detail. Also known as "Require customer initiated support case justification"</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_get_access_approval_settings">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the settings. Format is one of: * "projects/&#123;project&#125;/accessApprovalSettings" * "folders/&#123;folder&#125;/accessApprovalSettings" * "organizations/&#123;organization&#125;/accessApprovalSettings"</td>
</tr>
<tr>
    <td><CopyableCode code="activeKeyVersion" /></td>
    <td><code>string</code></td>
    <td>The asymmetric crypto key version to use for signing approval requests. Empty active_key_version indicates that a Google-managed key should be used for signing. This property will be ignored if set by an ancestor of this resource, and new non-empty values may not be set.</td>
</tr>
<tr>
    <td><CopyableCode code="ancestorHasActiveKeyVersion" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that an ancestor of this Project or Folder has set active_key_version (this field will always be unset for the organization since organizations do not have ancestors).</td>
</tr>
<tr>
    <td><CopyableCode code="ancestorsEnrolledServices" /></td>
    <td><code>array</code></td>
    <td>Output only. Field to differentiate ancestor enrolled services from locally enrolled services.</td>
</tr>
<tr>
    <td><CopyableCode code="approvalPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Policy configuration for Access Approval that sets the operating mode. The available policies are Transparency, Streamlined Support, and Approval Required. (id: CustomerApprovalApprovalPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveApprovalPolicy" /></td>
    <td><code>object</code></td>
    <td>Output only. Effective policy applied for Access Approval, inclusive of inheritance. (id: CustomerApprovalApprovalPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="enrolledAncestor" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that at least one service is enrolled for Access Approval in one or more ancestors of the Project or Folder (this field will always be unset for the organization since organizations do not have ancestors).</td>
</tr>
<tr>
    <td><CopyableCode code="enrolledServices" /></td>
    <td><code>array</code></td>
    <td>A list of Google Cloud Services for which the given resource has Access Approval enrolled. Access requests for the resource given by name against any of these services contained here will be required to have explicit approval. If name refers to an organization, enrollment can be done for individual services. If name refers to a folder or project, enrollment can only be done on an all or nothing basis. If a cloud_product is repeated in this list, the first entry will be honored and all following entries will be discarded.</td>
</tr>
<tr>
    <td><CopyableCode code="invalidKeyVersion" /></td>
    <td><code>boolean</code></td>
    <td>Output only. This field is read only (not settable via UpdateAccessApprovalSettings method). If the field is true, that indicates that there is some configuration issue with the active_key_version configured at this level in the resource hierarchy (e.g. it doesn't exist or the Access Approval service account doesn't have the correct permissions on it, etc.) This key version is not necessarily the effective key version at this level, as key versions are inherited top-down.</td>
</tr>
<tr>
    <td><CopyableCode code="notificationEmails" /></td>
    <td><code>array</code></td>
    <td>A list of email addresses to which notifications relating to approval requests should be sent. Notifications relating to a resource will be sent to all emails in the settings of ancestor resources of that resource. A maximum of 50 email addresses are allowed.</td>
</tr>
<tr>
    <td><CopyableCode code="notificationPubsubTopic" /></td>
    <td><code>string</code></td>
    <td>Optional. A pubsub topic that notifications relating to access approval are published to. Notifications include pre-approved accesses.</td>
</tr>
<tr>
    <td><CopyableCode code="preferNoBroadApprovalRequests" /></td>
    <td><code>boolean</code></td>
    <td>This field is used to set a preference for granularity of an access approval request. If true, Google personnel will be asked to send resource-level requests when possible. If false, Google personnel will be asked to send requests at the project level.</td>
</tr>
<tr>
    <td><CopyableCode code="preferredRequestExpirationDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Set the default access approval request expiration time. This value is able to be set directly by the customer at the time of approval, overriding this suggested value. We recommend setting this value to 30 days.</td>
</tr>
<tr>
    <td><CopyableCode code="requestScopeMaxWidthPreference" /></td>
    <td><code>string</code></td>
    <td>Optional. A setting that indicates the maximum scope of an Access Approval request: either organization, folder, or project. Google administrators will be asked to send requests no broader than the configured scope. (REQUEST_SCOPE_MAX_WIDTH_PREFERENCE_UNSPECIFIED, ORGANIZATION, FOLDER, PROJECT)</td>
</tr>
<tr>
    <td><CopyableCode code="requireCustomerVisibleJustification" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When enabled, Google will only be able to send approval requests for access reasons with a customer accessible case ID in the reason detail. Also known as "Require customer initiated support case justification"</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#folders_get_access_approval_settings"><CopyableCode code="folders_get_access_approval_settings" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td></td>
    <td>Gets the Access Approval settings associated with a project, folder, or organization.</td>
</tr>
<tr>
    <td><a href="#organizations_get_access_approval_settings"><CopyableCode code="organizations_get_access_approval_settings" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Gets the Access Approval settings associated with a project, folder, or organization.</td>
</tr>
<tr>
    <td><a href="#projects_get_access_approval_settings"><CopyableCode code="projects_get_access_approval_settings" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td></td>
    <td>Gets the Access Approval settings associated with a project, folder, or organization.</td>
</tr>
<tr>
    <td><a href="#folders_update_access_approval_settings"><CopyableCode code="folders_update_access_approval_settings" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings associated with a project, folder, or organization. Settings to update are determined by the value of field_mask.</td>
</tr>
<tr>
    <td><a href="#organizations_update_access_approval_settings"><CopyableCode code="organizations_update_access_approval_settings" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings associated with a project, folder, or organization. Settings to update are determined by the value of field_mask.</td>
</tr>
<tr>
    <td><a href="#projects_update_access_approval_settings"><CopyableCode code="projects_update_access_approval_settings" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings associated with a project, folder, or organization. Settings to update are determined by the value of field_mask.</td>
</tr>
<tr>
    <td><a href="#folders_delete_access_approval_settings"><CopyableCode code="folders_delete_access_approval_settings" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td></td>
    <td>Deletes the settings associated with a project, folder, or organization. This will have the effect of disabling Access Approval for the resource. Access Approval may remain active based on parent resource settings. To confirm the effective settings, call GetAccessApprovalSettings and verify effective setting is disabled.</td>
</tr>
<tr>
    <td><a href="#organizations_delete_access_approval_settings"><CopyableCode code="organizations_delete_access_approval_settings" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Deletes the settings associated with a project, folder, or organization. This will have the effect of disabling Access Approval for the resource. Access Approval may remain active based on parent resource settings. To confirm the effective settings, call GetAccessApprovalSettings and verify effective setting is disabled.</td>
</tr>
<tr>
    <td><a href="#projects_delete_access_approval_settings"><CopyableCode code="projects_delete_access_approval_settings" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td></td>
    <td>Deletes the settings associated with a project, folder, or organization. This will have the effect of disabling Access Approval for the resource. Access Approval may remain active based on parent resource settings. To confirm the effective settings, call GetAccessApprovalSettings and verify effective setting is disabled.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_get_access_approval_settings"
    values={[
        { label: 'folders_get_access_approval_settings', value: 'folders_get_access_approval_settings' },
        { label: 'organizations_get_access_approval_settings', value: 'organizations_get_access_approval_settings' },
        { label: 'projects_get_access_approval_settings', value: 'projects_get_access_approval_settings' }
    ]}
>
<TabItem value="folders_get_access_approval_settings">

Gets the Access Approval settings associated with a project, folder, or organization.

```sql
SELECT
name,
activeKeyVersion,
ancestorHasActiveKeyVersion,
ancestorsEnrolledServices,
approvalPolicy,
effectiveApprovalPolicy,
enrolledAncestor,
enrolledServices,
invalidKeyVersion,
notificationEmails,
notificationPubsubTopic,
preferNoBroadApprovalRequests,
preferredRequestExpirationDays,
requestScopeMaxWidthPreference,
requireCustomerVisibleJustification
FROM google.accessapproval.access_approval_settings
WHERE folders_id = '{{ folders_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_get_access_approval_settings">

Gets the Access Approval settings associated with a project, folder, or organization.

```sql
SELECT
name,
activeKeyVersion,
ancestorHasActiveKeyVersion,
ancestorsEnrolledServices,
approvalPolicy,
effectiveApprovalPolicy,
enrolledAncestor,
enrolledServices,
invalidKeyVersion,
notificationEmails,
notificationPubsubTopic,
preferNoBroadApprovalRequests,
preferredRequestExpirationDays,
requestScopeMaxWidthPreference,
requireCustomerVisibleJustification
FROM google.accessapproval.access_approval_settings
WHERE organizations_id = '{{ organizations_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_get_access_approval_settings">

Gets the Access Approval settings associated with a project, folder, or organization.

```sql
SELECT
name,
activeKeyVersion,
ancestorHasActiveKeyVersion,
ancestorsEnrolledServices,
approvalPolicy,
effectiveApprovalPolicy,
enrolledAncestor,
enrolledServices,
invalidKeyVersion,
notificationEmails,
notificationPubsubTopic,
preferNoBroadApprovalRequests,
preferredRequestExpirationDays,
requestScopeMaxWidthPreference,
requireCustomerVisibleJustification
FROM google.accessapproval.access_approval_settings
WHERE projects_id = '{{ projects_id }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_update_access_approval_settings"
    values={[
        { label: 'folders_update_access_approval_settings', value: 'folders_update_access_approval_settings' },
        { label: 'organizations_update_access_approval_settings', value: 'organizations_update_access_approval_settings' },
        { label: 'projects_update_access_approval_settings', value: 'projects_update_access_approval_settings' }
    ]}
>
<TabItem value="folders_update_access_approval_settings">

Updates the settings associated with a project, folder, or organization. Settings to update are determined by the value of field_mask.

```sql
UPDATE google.accessapproval.access_approval_settings
SET 
data__activeKeyVersion = '{{ activeKeyVersion }}',
data__approvalPolicy = '{{ approvalPolicy }}',
data__enrolledServices = '{{ enrolledServices }}',
data__name = '{{ name }}',
data__notificationEmails = '{{ notificationEmails }}',
data__notificationPubsubTopic = '{{ notificationPubsubTopic }}',
data__preferNoBroadApprovalRequests = {{ preferNoBroadApprovalRequests }},
data__preferredRequestExpirationDays = {{ preferredRequestExpirationDays }},
data__requestScopeMaxWidthPreference = '{{ requestScopeMaxWidthPreference }}',
data__requireCustomerVisibleJustification = {{ requireCustomerVisibleJustification }}
WHERE 
folders_id = '{{ folders_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
activeKeyVersion,
ancestorHasActiveKeyVersion,
ancestorsEnrolledServices,
approvalPolicy,
effectiveApprovalPolicy,
enrolledAncestor,
enrolledServices,
invalidKeyVersion,
notificationEmails,
notificationPubsubTopic,
preferNoBroadApprovalRequests,
preferredRequestExpirationDays,
requestScopeMaxWidthPreference,
requireCustomerVisibleJustification;
```
</TabItem>
<TabItem value="organizations_update_access_approval_settings">

Updates the settings associated with a project, folder, or organization. Settings to update are determined by the value of field_mask.

```sql
UPDATE google.accessapproval.access_approval_settings
SET 
data__activeKeyVersion = '{{ activeKeyVersion }}',
data__approvalPolicy = '{{ approvalPolicy }}',
data__enrolledServices = '{{ enrolledServices }}',
data__name = '{{ name }}',
data__notificationEmails = '{{ notificationEmails }}',
data__notificationPubsubTopic = '{{ notificationPubsubTopic }}',
data__preferNoBroadApprovalRequests = {{ preferNoBroadApprovalRequests }},
data__preferredRequestExpirationDays = {{ preferredRequestExpirationDays }},
data__requestScopeMaxWidthPreference = '{{ requestScopeMaxWidthPreference }}',
data__requireCustomerVisibleJustification = {{ requireCustomerVisibleJustification }}
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
activeKeyVersion,
ancestorHasActiveKeyVersion,
ancestorsEnrolledServices,
approvalPolicy,
effectiveApprovalPolicy,
enrolledAncestor,
enrolledServices,
invalidKeyVersion,
notificationEmails,
notificationPubsubTopic,
preferNoBroadApprovalRequests,
preferredRequestExpirationDays,
requestScopeMaxWidthPreference,
requireCustomerVisibleJustification;
```
</TabItem>
<TabItem value="projects_update_access_approval_settings">

Updates the settings associated with a project, folder, or organization. Settings to update are determined by the value of field_mask.

```sql
UPDATE google.accessapproval.access_approval_settings
SET 
data__activeKeyVersion = '{{ activeKeyVersion }}',
data__approvalPolicy = '{{ approvalPolicy }}',
data__enrolledServices = '{{ enrolledServices }}',
data__name = '{{ name }}',
data__notificationEmails = '{{ notificationEmails }}',
data__notificationPubsubTopic = '{{ notificationPubsubTopic }}',
data__preferNoBroadApprovalRequests = {{ preferNoBroadApprovalRequests }},
data__preferredRequestExpirationDays = {{ preferredRequestExpirationDays }},
data__requestScopeMaxWidthPreference = '{{ requestScopeMaxWidthPreference }}',
data__requireCustomerVisibleJustification = {{ requireCustomerVisibleJustification }}
WHERE 
projects_id = '{{ projects_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
activeKeyVersion,
ancestorHasActiveKeyVersion,
ancestorsEnrolledServices,
approvalPolicy,
effectiveApprovalPolicy,
enrolledAncestor,
enrolledServices,
invalidKeyVersion,
notificationEmails,
notificationPubsubTopic,
preferNoBroadApprovalRequests,
preferredRequestExpirationDays,
requestScopeMaxWidthPreference,
requireCustomerVisibleJustification;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="folders_delete_access_approval_settings"
    values={[
        { label: 'folders_delete_access_approval_settings', value: 'folders_delete_access_approval_settings' },
        { label: 'organizations_delete_access_approval_settings', value: 'organizations_delete_access_approval_settings' },
        { label: 'projects_delete_access_approval_settings', value: 'projects_delete_access_approval_settings' }
    ]}
>
<TabItem value="folders_delete_access_approval_settings">

Deletes the settings associated with a project, folder, or organization. This will have the effect of disabling Access Approval for the resource. Access Approval may remain active based on parent resource settings. To confirm the effective settings, call GetAccessApprovalSettings and verify effective setting is disabled.

```sql
DELETE FROM google.accessapproval.access_approval_settings
WHERE folders_id = '{{ folders_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_delete_access_approval_settings">

Deletes the settings associated with a project, folder, or organization. This will have the effect of disabling Access Approval for the resource. Access Approval may remain active based on parent resource settings. To confirm the effective settings, call GetAccessApprovalSettings and verify effective setting is disabled.

```sql
DELETE FROM google.accessapproval.access_approval_settings
WHERE organizations_id = '{{ organizations_id }}' --required
;
```
</TabItem>
<TabItem value="projects_delete_access_approval_settings">

Deletes the settings associated with a project, folder, or organization. This will have the effect of disabling Access Approval for the resource. Access Approval may remain active based on parent resource settings. To confirm the effective settings, call GetAccessApprovalSettings and verify effective setting is disabled.

```sql
DELETE FROM google.accessapproval.access_approval_settings
WHERE projects_id = '{{ projects_id }}' --required
;
```
</TabItem>
</Tabs>
