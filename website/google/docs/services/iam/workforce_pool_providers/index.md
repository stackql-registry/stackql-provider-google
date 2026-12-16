--- 
title: workforce_pool_providers
hide_title: false
hide_table_of_contents: false
keywords:
  - workforce_pool_providers
  - iam
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workforce_pool_providers resource in the google iam service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workforce_pool_providers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workforce_pool_providers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.iam.workforce_pool_providers" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td>Identifier. The resource name of the provider. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool_id&#125;/providers/&#123;provider_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="attributeCondition" /></td>
    <td><code>string</code></td>
    <td>Optional. A [Common Expression Language](https://opensource.google/projects/cel) expression, in plain text, to restrict what otherwise valid authentication credentials issued by the provider should not be accepted. The expression must output a boolean representing whether to allow the federation. The following keywords may be referenced in the expressions: * `assertion`: JSON representing the authentication credential issued by the provider. * `google`: The Google attributes mapped from the assertion in the `attribute_mappings`. `google.profile_photo`, `google.display_name` and `google.posix_username` are not supported. * `attribute`: The custom attributes mapped from the assertion in the `attribute_mappings`. The maximum length of the attribute condition expression is 4096 characters. If unspecified, all valid authentication credentials will be accepted. The following example shows how to only allow credentials with a mapped `google.groups` value of `admins`: ``` "'admins' in google.groups" ```</td>
</tr>
<tr>
    <td><CopyableCode code="attributeMapping" /></td>
    <td><code>object</code></td>
    <td>Required. Maps attributes from the authentication credentials issued by an external identity provider to Google Cloud attributes, such as `subject` and `segment`. Each key must be a string specifying the Google Cloud IAM attribute to map to. The following keys are supported: * `google.subject`: The principal IAM is authenticating. You can reference this value in IAM bindings. This is also the subject that appears in Cloud Logging logs. This is a required field and the mapped subject cannot exceed 127 bytes. * `google.groups`: Groups the authenticating user belongs to. You can grant groups access to resources using an IAM `principalSet` binding; access applies to all members of the group. * `google.display_name`: The name of the authenticated user. This is an optional field and the mapped display name cannot exceed 100 bytes. If not set, `google.subject` will be displayed instead. This attribute cannot be referenced in IAM bindings. * `google.profile_photo`: The URL that specifies the authenticated user's thumbnail photo. This is an optional field. When set, the image will be visible as the user's profile picture. If not set, a generic user icon will be displayed instead. This attribute cannot be referenced in IAM bindings. * `google.posix_username`: The Linux username used by OS Login. This is an optional field and the mapped POSIX username cannot exceed 32 characters. The key must match the regex `^a-zA-Z0-9._&#123;0,31&#125;$`. This attribute cannot be referenced in IAM bindings. You can also provide custom attributes by specifying `attribute.&#123;custom_attribute&#125;`, where &#123;custom_attribute&#125; is the name of the custom attribute to be mapped. You can define a maximum of 50 custom attributes. The maximum length of a mapped attribute key is 100 characters, and the key may only contain the characters `[a-z0-9_]`. You can reference these attributes in IAM policies to define fine-grained access for a workforce pool to Google Cloud resources. For example: * `google.subject`: `principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool&#125;/subject/&#123;value&#125;` * `google.groups`: `principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool&#125;/group/&#123;value&#125;` * `attribute.&#123;custom_attribute&#125;`: `principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool&#125;/attribute.&#123;custom_attribute&#125;/&#123;value&#125;` Each value must be a [Common Expression Language] (https://opensource.google/projects/cel) function that maps an identity provider credential to the normalized attribute specified by the corresponding map key. You can use the `assertion` keyword in the expression to access a JSON representation of the authentication credential issued by the provider. The maximum length of an attribute mapping expression is 2048 characters. When evaluated, the total size of all mapped attributes must not exceed 16 KB. For OIDC providers, you must supply a custom mapping that includes the `google.subject` attribute. For example, the following maps the `sub` claim of the incoming credential to the `subject` attribute on a Google token: ``` &#123;"google.subject": "assertion.sub"&#125; ```</td>
</tr>
<tr>
    <td><CopyableCode code="attributeSyncInterval" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. An interval that determines how often user attributes are synced from the IdP. Must be between 30 minutes (1800s) and 12 hours (43200s). This configuration is used only when the Google Cloud session length policy is configured. When Google Cloud session length policy is configured and `attribute_sync_interval` is not configured, attributes are synced after a default interval of 30 minutes (1800s).</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the provider. Cannot exceed 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="detailedAuditLogging" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, populates additional debug information in Cloud Audit Logs for this provider. Logged attribute mappings and values can be found in `sts.googleapis.com` data access logs. Default value is false.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables the workforce pool provider. You cannot use a disabled provider to exchange tokens. However, existing tokens still grant access.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. A display name for the provider. Cannot exceed 32 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time after which the workforce identity pool provider will be permanently purged and cannot be recovered.</td>
</tr>
<tr>
    <td><CopyableCode code="extendedAttributesOauth2Client" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for OAuth 2.0 client used to get the extended group memberships for user identities. Only the `AZURE_AD_GROUPS_ID` attribute type is supported. Extended groups supports a subset of Google Cloud services. When the user accesses these services, extended group memberships override the mapped `google.groups` attribute. Extended group memberships cannot be used in attribute mapping or attribute condition expressions. To keep extended group memberships up to date, extended groups are retrieved when the user signs in and at regular intervals during the user's active session. Each user identity in the workforce identity pool must map to a unique Microsoft Entra ID user. (id: GoogleIamAdminV1WorkforcePoolProviderExtraAttributesOAuth2Client)</td>
</tr>
<tr>
    <td><CopyableCode code="extraAttributesOauth2Client" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines the configuration for the OAuth 2.0 client that is used to get the additional user attributes in a separate backchannel call to the identity provider. This should be used when users can't get the required claims in authentication credentials. Currently, the OAuth 2.0 protocol is the only supported authorization method for this backchannel call. (id: GoogleIamAdminV1WorkforcePoolProviderExtraAttributesOAuth2Client)</td>
</tr>
<tr>
    <td><CopyableCode code="oidc" /></td>
    <td><code>object</code></td>
    <td>An OpenID Connect 1.0 identity provider configuration. (id: GoogleIamAdminV1WorkforcePoolProviderOidc)</td>
</tr>
<tr>
    <td><CopyableCode code="saml" /></td>
    <td><code>object</code></td>
    <td>A SAML identity provider configuration. (id: GoogleIamAdminV1WorkforcePoolProviderSaml)</td>
</tr>
<tr>
    <td><CopyableCode code="scimUsage" /></td>
    <td><code>string</code></td>
    <td>Optional. Gemini Enterprise and Looker only. Specifies whether the workforce identity pool provider uses SCIM-managed groups, or users and groups. The `scim_usage` and `extended_attributes_oauth2_client` fields are mutually exclusive. A request that enables both fields on the same workforce identity pool provider will produce an error. (SCIM_USAGE_UNSPECIFIED, ENABLED_FOR_GROUPS, ENABLED_FOR_USERS_GROUPS)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the provider. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="vendorType" /></td>
    <td><code>string</code></td>
    <td>Optional. The vendor type of the third-party identity provider. (VENDOR_TYPE_UNSPECIFIED, ENTRA_ID, OKTA, PING_FEDERATE, ADFS, KEYCLOAK, FORGE_ROCK, JUMP_CLOUD, ONE_LOGIN, GENERIC)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td>Identifier. The resource name of the provider. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool_id&#125;/providers/&#123;provider_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="attributeCondition" /></td>
    <td><code>string</code></td>
    <td>Optional. A [Common Expression Language](https://opensource.google/projects/cel) expression, in plain text, to restrict what otherwise valid authentication credentials issued by the provider should not be accepted. The expression must output a boolean representing whether to allow the federation. The following keywords may be referenced in the expressions: * `assertion`: JSON representing the authentication credential issued by the provider. * `google`: The Google attributes mapped from the assertion in the `attribute_mappings`. `google.profile_photo`, `google.display_name` and `google.posix_username` are not supported. * `attribute`: The custom attributes mapped from the assertion in the `attribute_mappings`. The maximum length of the attribute condition expression is 4096 characters. If unspecified, all valid authentication credentials will be accepted. The following example shows how to only allow credentials with a mapped `google.groups` value of `admins`: ``` "'admins' in google.groups" ```</td>
</tr>
<tr>
    <td><CopyableCode code="attributeMapping" /></td>
    <td><code>object</code></td>
    <td>Required. Maps attributes from the authentication credentials issued by an external identity provider to Google Cloud attributes, such as `subject` and `segment`. Each key must be a string specifying the Google Cloud IAM attribute to map to. The following keys are supported: * `google.subject`: The principal IAM is authenticating. You can reference this value in IAM bindings. This is also the subject that appears in Cloud Logging logs. This is a required field and the mapped subject cannot exceed 127 bytes. * `google.groups`: Groups the authenticating user belongs to. You can grant groups access to resources using an IAM `principalSet` binding; access applies to all members of the group. * `google.display_name`: The name of the authenticated user. This is an optional field and the mapped display name cannot exceed 100 bytes. If not set, `google.subject` will be displayed instead. This attribute cannot be referenced in IAM bindings. * `google.profile_photo`: The URL that specifies the authenticated user's thumbnail photo. This is an optional field. When set, the image will be visible as the user's profile picture. If not set, a generic user icon will be displayed instead. This attribute cannot be referenced in IAM bindings. * `google.posix_username`: The Linux username used by OS Login. This is an optional field and the mapped POSIX username cannot exceed 32 characters. The key must match the regex `^a-zA-Z0-9._&#123;0,31&#125;$`. This attribute cannot be referenced in IAM bindings. You can also provide custom attributes by specifying `attribute.&#123;custom_attribute&#125;`, where &#123;custom_attribute&#125; is the name of the custom attribute to be mapped. You can define a maximum of 50 custom attributes. The maximum length of a mapped attribute key is 100 characters, and the key may only contain the characters `[a-z0-9_]`. You can reference these attributes in IAM policies to define fine-grained access for a workforce pool to Google Cloud resources. For example: * `google.subject`: `principal://iam.googleapis.com/locations/global/workforcePools/&#123;pool&#125;/subject/&#123;value&#125;` * `google.groups`: `principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool&#125;/group/&#123;value&#125;` * `attribute.&#123;custom_attribute&#125;`: `principalSet://iam.googleapis.com/locations/global/workforcePools/&#123;pool&#125;/attribute.&#123;custom_attribute&#125;/&#123;value&#125;` Each value must be a [Common Expression Language] (https://opensource.google/projects/cel) function that maps an identity provider credential to the normalized attribute specified by the corresponding map key. You can use the `assertion` keyword in the expression to access a JSON representation of the authentication credential issued by the provider. The maximum length of an attribute mapping expression is 2048 characters. When evaluated, the total size of all mapped attributes must not exceed 16 KB. For OIDC providers, you must supply a custom mapping that includes the `google.subject` attribute. For example, the following maps the `sub` claim of the incoming credential to the `subject` attribute on a Google token: ``` &#123;"google.subject": "assertion.sub"&#125; ```</td>
</tr>
<tr>
    <td><CopyableCode code="attributeSyncInterval" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. An interval that determines how often user attributes are synced from the IdP. Must be between 30 minutes (1800s) and 12 hours (43200s). This configuration is used only when the Google Cloud session length policy is configured. When Google Cloud session length policy is configured and `attribute_sync_interval` is not configured, attributes are synced after a default interval of 30 minutes (1800s).</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the provider. Cannot exceed 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="detailedAuditLogging" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, populates additional debug information in Cloud Audit Logs for this provider. Logged attribute mappings and values can be found in `sts.googleapis.com` data access logs. Default value is false.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disables the workforce pool provider. You cannot use a disabled provider to exchange tokens. However, existing tokens still grant access.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. A display name for the provider. Cannot exceed 32 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time after which the workforce identity pool provider will be permanently purged and cannot be recovered.</td>
</tr>
<tr>
    <td><CopyableCode code="extendedAttributesOauth2Client" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for OAuth 2.0 client used to get the extended group memberships for user identities. Only the `AZURE_AD_GROUPS_ID` attribute type is supported. Extended groups supports a subset of Google Cloud services. When the user accesses these services, extended group memberships override the mapped `google.groups` attribute. Extended group memberships cannot be used in attribute mapping or attribute condition expressions. To keep extended group memberships up to date, extended groups are retrieved when the user signs in and at regular intervals during the user's active session. Each user identity in the workforce identity pool must map to a unique Microsoft Entra ID user. (id: GoogleIamAdminV1WorkforcePoolProviderExtraAttributesOAuth2Client)</td>
</tr>
<tr>
    <td><CopyableCode code="extraAttributesOauth2Client" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines the configuration for the OAuth 2.0 client that is used to get the additional user attributes in a separate backchannel call to the identity provider. This should be used when users can't get the required claims in authentication credentials. Currently, the OAuth 2.0 protocol is the only supported authorization method for this backchannel call. (id: GoogleIamAdminV1WorkforcePoolProviderExtraAttributesOAuth2Client)</td>
</tr>
<tr>
    <td><CopyableCode code="oidc" /></td>
    <td><code>object</code></td>
    <td>An OpenID Connect 1.0 identity provider configuration. (id: GoogleIamAdminV1WorkforcePoolProviderOidc)</td>
</tr>
<tr>
    <td><CopyableCode code="saml" /></td>
    <td><code>object</code></td>
    <td>A SAML identity provider configuration. (id: GoogleIamAdminV1WorkforcePoolProviderSaml)</td>
</tr>
<tr>
    <td><CopyableCode code="scimUsage" /></td>
    <td><code>string</code></td>
    <td>Optional. Gemini Enterprise and Looker only. Specifies whether the workforce identity pool provider uses SCIM-managed groups, or users and groups. The `scim_usage` and `extended_attributes_oauth2_client` fields are mutually exclusive. A request that enables both fields on the same workforce identity pool provider will produce an error. (SCIM_USAGE_UNSPECIFIED, ENABLED_FOR_GROUPS, ENABLED_FOR_USERS_GROUPS)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the provider. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="vendorType" /></td>
    <td><code>string</code></td>
    <td>Optional. The vendor type of the third-party identity provider. (VENDOR_TYPE_UNSPECIFIED, ENTRA_ID, OKTA, PING_FEDERATE, ADFS, KEYCLOAK, FORGE_ROCK, JUMP_CLOUD, ONE_LOGIN, GENERIC)</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a></td>
    <td></td>
    <td>Gets an individual WorkforcePoolProvider.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists all non-deleted WorkforcePoolProviders in a WorkforcePool. If `show_deleted` is set to `true`, then deleted providers are also listed.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a></td>
    <td><a href="#parameter-workforce_pool_provider_id"><code>workforce_pool_provider_id</code></a></td>
    <td>Creates a new WorkforcePoolProvider in a WorkforcePool. You cannot reuse the name of a deleted provider until 30 days after deletion.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing WorkforcePoolProvider.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a></td>
    <td></td>
    <td>Deletes a WorkforcePoolProvider. Deleting a provider does not revoke credentials that have already been issued; they continue to grant access. You can undelete a provider for 30 days. After 30 days, deletion is permanent. You cannot update deleted providers. However, you can view and list them.</td>
</tr>
<tr>
    <td><a href="#undelete"><CopyableCode code="undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workforcePoolsId"><code>workforcePoolsId</code></a>, <a href="#parameter-providersId"><code>providersId</code></a></td>
    <td></td>
    <td>Undeletes a WorkforcePoolProvider, as long as it was deleted fewer than 30 days ago.</td>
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
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-providersId">
    <td><CopyableCode code="providersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-providers_id">
    <td><CopyableCode code="providers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: providersId)</td>
</tr>
<tr id="parameter-workforcePoolsId">
    <td><CopyableCode code="workforcePoolsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workforce_pools_id">
    <td><CopyableCode code="workforce_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workforcePoolsId)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-show_deleted">
    <td><CopyableCode code="show_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showDeleted)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-workforce_pool_provider_id">
    <td><CopyableCode code="workforce_pool_provider_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workforcePoolProviderId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets an individual WorkforcePoolProvider.

```sql
SELECT
name,
attributeCondition,
attributeMapping,
attributeSyncInterval,
description,
detailedAuditLogging,
disabled,
displayName,
expireTime,
extendedAttributesOauth2Client,
extraAttributesOauth2Client,
oidc,
saml,
scimUsage,
state,
vendorType
FROM google.iam.workforce_pool_providers
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND providers_id = '{{ providers_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all non-deleted WorkforcePoolProviders in a WorkforcePool. If `show_deleted` is set to `true`, then deleted providers are also listed.

```sql
SELECT
name,
attributeCondition,
attributeMapping,
attributeSyncInterval,
description,
detailedAuditLogging,
disabled,
displayName,
expireTime,
extendedAttributesOauth2Client,
extraAttributesOauth2Client,
oidc,
saml,
scimUsage,
state,
vendorType
FROM google.iam.workforce_pool_providers
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND show_deleted = '{{ show_deleted }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new WorkforcePoolProvider in a WorkforcePool. You cannot reuse the name of a deleted provider until 30 days after deletion.

```sql
INSERT INTO google.iam.workforce_pool_providers (
data__attributeCondition,
data__attributeMapping,
data__attributeSyncInterval,
data__description,
data__detailedAuditLogging,
data__disabled,
data__displayName,
data__extendedAttributesOauth2Client,
data__extraAttributesOauth2Client,
data__name,
data__oidc,
data__saml,
data__scimUsage,
data__vendorType,
locations_id,
workforce_pools_id,
workforce_pool_provider_id
)
SELECT 
'{{ attributeCondition }}',
'{{ attributeMapping }}',
'{{ attributeSyncInterval }}',
'{{ description }}',
{{ detailedAuditLogging }},
{{ disabled }},
'{{ displayName }}',
'{{ extendedAttributesOauth2Client }}',
'{{ extraAttributesOauth2Client }}',
'{{ name }}',
'{{ oidc }}',
'{{ saml }}',
'{{ scimUsage }}',
'{{ vendorType }}',
'{{ locations_id }}',
'{{ workforce_pools_id }}',
'{{ workforce_pool_provider_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: workforce_pool_providers
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the workforce_pool_providers resource.
    - name: workforce_pools_id
      value: "{{ workforce_pools_id }}"
      description: Required parameter for the workforce_pool_providers resource.
    - name: attributeCondition
      value: "{{ attributeCondition }}"
      description: |
        Optional. A [Common Expression Language](https://opensource.google/projects/cel) expression, in plain text, to restrict what otherwise valid authentication credentials issued by the provider should not be accepted. The expression must output a boolean representing whether to allow the federation. The following keywords may be referenced in the expressions: * \`assertion\`: JSON representing the authentication credential issued by the provider. * \`google\`: The Google attributes mapped from the assertion in the \`attribute_mappings\`. \`google.profile_photo\`, \`google.display_name\` and \`google.posix_username\` are not supported. * \`attribute\`: The custom attributes mapped from the assertion in the \`attribute_mappings\`. The maximum length of the attribute condition expression is 4096 characters. If unspecified, all valid authentication credentials will be accepted. The following example shows how to only allow credentials with a mapped \`google.groups\` value of \`admins\`: \`\`\` "'admins' in google.groups" \`\`\`
    - name: attributeMapping
      value: "{{ attributeMapping }}"
      description: |
        Required. Maps attributes from the authentication credentials issued by an external identity provider to Google Cloud attributes, such as \`subject\` and \`segment\`. Each key must be a string specifying the Google Cloud IAM attribute to map to. The following keys are supported: * \`google.subject\`: The principal IAM is authenticating. You can reference this value in IAM bindings. This is also the subject that appears in Cloud Logging logs. This is a required field and the mapped subject cannot exceed 127 bytes. * \`google.groups\`: Groups the authenticating user belongs to. You can grant groups access to resources using an IAM \`principalSet\` binding; access applies to all members of the group. * \`google.display_name\`: The name of the authenticated user. This is an optional field and the mapped display name cannot exceed 100 bytes. If not set, \`google.subject\` will be displayed instead. This attribute cannot be referenced in IAM bindings. * \`google.profile_photo\`: The URL that specifies the authenticated user's thumbnail photo. This is an optional field. When set, the image will be visible as the user's profile picture. If not set, a generic user icon will be displayed instead. This attribute cannot be referenced in IAM bindings. * \`google.posix_username\`: The Linux username used by OS Login. This is an optional field and the mapped POSIX username cannot exceed 32 characters. The key must match the regex \`^a-zA-Z0-9._{0,31}$\`. This attribute cannot be referenced in IAM bindings. You can also provide custom attributes by specifying \`attribute.{custom_attribute}\`, where {custom_attribute} is the name of the custom attribute to be mapped. You can define a maximum of 50 custom attributes. The maximum length of a mapped attribute key is 100 characters, and the key may only contain the characters \`[a-z0-9_]\`. You can reference these attributes in IAM policies to define fine-grained access for a workforce pool to Google Cloud resources. For example: * \`google.subject\`: \`principal://iam.googleapis.com/locations/global/workforcePools/{pool}/subject/{value}\` * \`google.groups\`: \`principalSet://iam.googleapis.com/locations/global/workforcePools/{pool}/group/{value}\` * \`attribute.{custom_attribute}\`: \`principalSet://iam.googleapis.com/locations/global/workforcePools/{pool}/attribute.{custom_attribute}/{value}\` Each value must be a [Common Expression Language] (https://opensource.google/projects/cel) function that maps an identity provider credential to the normalized attribute specified by the corresponding map key. You can use the \`assertion\` keyword in the expression to access a JSON representation of the authentication credential issued by the provider. The maximum length of an attribute mapping expression is 2048 characters. When evaluated, the total size of all mapped attributes must not exceed 16 KB. For OIDC providers, you must supply a custom mapping that includes the \`google.subject\` attribute. For example, the following maps the \`sub\` claim of the incoming credential to the \`subject\` attribute on a Google token: \`\`\` {"google.subject": "assertion.sub"} \`\`\`
    - name: attributeSyncInterval
      value: "{{ attributeSyncInterval }}"
      description: |
        Optional. An interval that determines how often user attributes are synced from the IdP. Must be between 30 minutes (1800s) and 12 hours (43200s). This configuration is used only when the Google Cloud session length policy is configured. When Google Cloud session length policy is configured and \`attribute_sync_interval\` is not configured, attributes are synced after a default interval of 30 minutes (1800s).
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the provider. Cannot exceed 256 characters.
    - name: detailedAuditLogging
      value: {{ detailedAuditLogging }}
      description: |
        Optional. If true, populates additional debug information in Cloud Audit Logs for this provider. Logged attribute mappings and values can be found in \`sts.googleapis.com\` data access logs. Default value is false.
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. Disables the workforce pool provider. You cannot use a disabled provider to exchange tokens. However, existing tokens still grant access.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. A display name for the provider. Cannot exceed 32 characters.
    - name: extendedAttributesOauth2Client
      description: |
        Optional. The configuration for OAuth 2.0 client used to get the extended group memberships for user identities. Only the \`AZURE_AD_GROUPS_ID\` attribute type is supported. Extended groups supports a subset of Google Cloud services. When the user accesses these services, extended group memberships override the mapped \`google.groups\` attribute. Extended group memberships cannot be used in attribute mapping or attribute condition expressions. To keep extended group memberships up to date, extended groups are retrieved when the user signs in and at regular intervals during the user's active session. Each user identity in the workforce identity pool must map to a unique Microsoft Entra ID user.
      value:
        attributesType: "{{ attributesType }}"
        clientId: "{{ clientId }}"
        clientSecret:
          value:
            plainText: "{{ plainText }}"
            thumbprint: "{{ thumbprint }}"
        issuerUri: "{{ issuerUri }}"
        queryParameters:
          filter: "{{ filter }}"
    - name: extraAttributesOauth2Client
      description: |
        Optional. Defines the configuration for the OAuth 2.0 client that is used to get the additional user attributes in a separate backchannel call to the identity provider. This should be used when users can't get the required claims in authentication credentials. Currently, the OAuth 2.0 protocol is the only supported authorization method for this backchannel call.
      value:
        attributesType: "{{ attributesType }}"
        clientId: "{{ clientId }}"
        clientSecret:
          value:
            plainText: "{{ plainText }}"
            thumbprint: "{{ thumbprint }}"
        issuerUri: "{{ issuerUri }}"
        queryParameters:
          filter: "{{ filter }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the provider. Format: \`locations/{location}/workforcePools/{workforce_pool_id}/providers/{provider_id}\`
    - name: oidc
      description: |
        An OpenID Connect 1.0 identity provider configuration.
      value:
        clientId: "{{ clientId }}"
        clientSecret:
          value:
            plainText: "{{ plainText }}"
            thumbprint: "{{ thumbprint }}"
        issuerUri: "{{ issuerUri }}"
        jwksJson: "{{ jwksJson }}"
        webSsoConfig:
          additionalScopes:
            - "{{ additionalScopes }}"
          assertionClaimsBehavior: "{{ assertionClaimsBehavior }}"
          responseType: "{{ responseType }}"
    - name: saml
      description: |
        A SAML identity provider configuration.
      value:
        idpMetadataXml: "{{ idpMetadataXml }}"
    - name: scimUsage
      value: "{{ scimUsage }}"
      description: |
        Optional. Gemini Enterprise and Looker only. Specifies whether the workforce identity pool provider uses SCIM-managed groups, or users and groups. The \`scim_usage\` and \`extended_attributes_oauth2_client\` fields are mutually exclusive. A request that enables both fields on the same workforce identity pool provider will produce an error.
      valid_values: ['SCIM_USAGE_UNSPECIFIED', 'ENABLED_FOR_GROUPS', 'ENABLED_FOR_USERS_GROUPS']
    - name: vendorType
      value: "{{ vendorType }}"
      description: |
        Optional. The vendor type of the third-party identity provider.
      valid_values: ['VENDOR_TYPE_UNSPECIFIED', 'ENTRA_ID', 'OKTA', 'PING_FEDERATE', 'ADFS', 'KEYCLOAK', 'FORGE_ROCK', 'JUMP_CLOUD', 'ONE_LOGIN', 'GENERIC']
    - name: workforce_pool_provider_id
      value: "{{ workforce_pool_provider_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates an existing WorkforcePoolProvider.

```sql
UPDATE google.iam.workforce_pool_providers
SET 
data__attributeCondition = '{{ attributeCondition }}',
data__attributeMapping = '{{ attributeMapping }}',
data__attributeSyncInterval = '{{ attributeSyncInterval }}',
data__description = '{{ description }}',
data__detailedAuditLogging = {{ detailedAuditLogging }},
data__disabled = {{ disabled }},
data__displayName = '{{ displayName }}',
data__extendedAttributesOauth2Client = '{{ extendedAttributesOauth2Client }}',
data__extraAttributesOauth2Client = '{{ extraAttributesOauth2Client }}',
data__name = '{{ name }}',
data__oidc = '{{ oidc }}',
data__saml = '{{ saml }}',
data__scimUsage = '{{ scimUsage }}',
data__vendorType = '{{ vendorType }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND providers_id = '{{ providers_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a WorkforcePoolProvider. Deleting a provider does not revoke credentials that have already been issued; they continue to grant access. You can undelete a provider for 30 days. After 30 days, deletion is permanent. You cannot update deleted providers. However, you can view and list them.

```sql
DELETE FROM google.iam.workforce_pool_providers
WHERE locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND providers_id = '{{ providers_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="undelete"
    values={[
        { label: 'undelete', value: 'undelete' }
    ]}
>
<TabItem value="undelete">

Undeletes a WorkforcePoolProvider, as long as it was deleted fewer than 30 days ago.

```sql
EXEC google.iam.workforce_pool_providers.undelete 
@locationsId='{{ locationsId }}' --required, 
@workforcePoolsId='{{ workforcePoolsId }}' --required, 
@providersId='{{ providersId }}' --required 
;
```
</TabItem>
</Tabs>
