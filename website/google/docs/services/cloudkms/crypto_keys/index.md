--- 
title: crypto_keys
hide_title: false
hide_table_of_contents: false
keywords:
  - crypto_keys
  - cloudkms
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the crypto_keys resource in the google cloudkms service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>crypto_keys</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="crypto_keys" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudkms.crypto_keys" /></td></tr>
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
    <td>Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CryptoKey was created.</td>
</tr>
<tr>
    <td><CopyableCode code="cryptoKeyBackend" /></td>
    <td><code>string</code></td>
    <td>Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Only applicable if CryptoKeyVersions have a ProtectionLevel of HSM_SINGLE_TENANT, with the resource name in the format `projects/*/locations/*/singleTenantHsmInstances/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.</td>
</tr>
<tr>
    <td><CopyableCode code="destroyScheduledDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 30 days.</td>
</tr>
<tr>
    <td><CopyableCode code="importOnly" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. Whether this key may contain imported versions only.</td>
</tr>
<tr>
    <td><CopyableCode code="keyAccessJustificationsPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. The policy used for Key Access Justifications Policy Enforcement. If this field is present and this key is enrolled in Key Access Justifications Policy Enforcement, the policy will be evaluated in encrypt, decrypt, and sign operations, and the operation will fail if rejected by the policy. The policy is defined by specifying zero or more allowed justification codes. https://cloud.google.com/assured-workloads/key-access-justifications/docs/justification-codes By default, this field is absent, and all justification codes are allowed. If the `key_access_justifications_policy.allowed_access_reasons` is empty (zero allowed justification code), all encrypt, decrypt, and sign operations will fail. (id: KeyAccessJustificationsPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).</td>
</tr>
<tr>
    <td><CopyableCode code="nextRotationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.</td>
</tr>
<tr>
    <td><CopyableCode code="primary" /></td>
    <td><code>object</code></td>
    <td>Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey's primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted. (id: CryptoKeyVersion)</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>string</code></td>
    <td>Immutable. The immutable purpose of this CryptoKey. (CRYPTO_KEY_PURPOSE_UNSPECIFIED, ENCRYPT_DECRYPT, ASYMMETRIC_SIGN, ASYMMETRIC_DECRYPT, RAW_ENCRYPT_DECRYPT, MAC, KEY_ENCAPSULATION, AES_WRAPPING)</td>
</tr>
<tr>
    <td><CopyableCode code="rotationPeriod" /></td>
    <td><code>string (google-duration)</code></td>
    <td>next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.</td>
</tr>
<tr>
    <td><CopyableCode code="versionTemplate" /></td>
    <td><code>object</code></td>
    <td>A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template. (id: CryptoKeyVersionTemplate)</td>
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
    <td>Output only. The resource name for this CryptoKey in the format `projects/*/locations/*/keyRings/*/cryptoKeys/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CryptoKey was created.</td>
</tr>
<tr>
    <td><CopyableCode code="cryptoKeyBackend" /></td>
    <td><code>string</code></td>
    <td>Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format `projects/*/locations/*/ekmConnections/*`. Only applicable if CryptoKeyVersions have a ProtectionLevel of HSM_SINGLE_TENANT, with the resource name in the format `projects/*/locations/*/singleTenantHsmInstances/*`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.</td>
</tr>
<tr>
    <td><CopyableCode code="destroyScheduledDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 30 days.</td>
</tr>
<tr>
    <td><CopyableCode code="importOnly" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. Whether this key may contain imported versions only.</td>
</tr>
<tr>
    <td><CopyableCode code="keyAccessJustificationsPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. The policy used for Key Access Justifications Policy Enforcement. If this field is present and this key is enrolled in Key Access Justifications Policy Enforcement, the policy will be evaluated in encrypt, decrypt, and sign operations, and the operation will fail if rejected by the policy. The policy is defined by specifying zero or more allowed justification codes. https://cloud.google.com/assured-workloads/key-access-justifications/docs/justification-codes By default, this field is absent, and all justification codes are allowed. If the `key_access_justifications_policy.allowed_access_reasons` is empty (zero allowed justification code), all encrypt, decrypt, and sign operations will fail. (id: KeyAccessJustificationsPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).</td>
</tr>
<tr>
    <td><CopyableCode code="nextRotationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.</td>
</tr>
<tr>
    <td><CopyableCode code="primary" /></td>
    <td><code>object</code></td>
    <td>Output only. A copy of the "primary" CryptoKeyVersion that will be used by Encrypt when this CryptoKey is given in EncryptRequest.name. The CryptoKey's primary version can be updated via UpdateCryptoKeyPrimaryVersion. Keys with purpose ENCRYPT_DECRYPT may have a primary. For other keys, this field will be omitted. (id: CryptoKeyVersion)</td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>string</code></td>
    <td>Immutable. The immutable purpose of this CryptoKey. (CRYPTO_KEY_PURPOSE_UNSPECIFIED, ENCRYPT_DECRYPT, ASYMMETRIC_SIGN, ASYMMETRIC_DECRYPT, RAW_ENCRYPT_DECRYPT, MAC, KEY_ENCAPSULATION, AES_WRAPPING)</td>
</tr>
<tr>
    <td><CopyableCode code="rotationPeriod" /></td>
    <td><code>string (google-duration)</code></td>
    <td>next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.</td>
</tr>
<tr>
    <td><CopyableCode code="versionTemplate" /></td>
    <td><code>object</code></td>
    <td>A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template. (id: CryptoKeyVersionTemplate)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-key_rings_id"><code>key_rings_id</code></a>, <a href="#parameter-crypto_keys_id"><code>crypto_keys_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns metadata for a given CryptoKey, as well as its primary CryptoKeyVersion.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-key_rings_id"><code>key_rings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-version_view"><code>version_view</code></a></td>
    <td>Lists CryptoKeys.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-key_rings_id"><code>key_rings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-crypto_key_id"><code>crypto_key_id</code></a>, <a href="#parameter-skip_initial_version_creation"><code>skip_initial_version_creation</code></a>, <a href="#parameter-trusted_wrapping_enabled"><code>trusted_wrapping_enabled</code></a></td>
    <td>Create a new CryptoKey within a KeyRing. CryptoKey.purpose and CryptoKey.version_template.algorithm are required.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-key_rings_id"><code>key_rings_id</code></a>, <a href="#parameter-crypto_keys_id"><code>crypto_keys_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a CryptoKey.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-key_rings_id"><code>key_rings_id</code></a>, <a href="#parameter-crypto_keys_id"><code>crypto_keys_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Permanently deletes the given CryptoKey. All child CryptoKeyVersions must have been previously deleted using KeyManagementService.DeleteCryptoKeyVersion. The specified crypto key will be immediately and permanently deleted upon calling this method. This action cannot be undone.</td>
</tr>
<tr>
    <td><a href="#decrypt"><CopyableCode code="decrypt" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-keyRingsId"><code>keyRingsId</code></a>, <a href="#parameter-cryptoKeysId"><code>cryptoKeysId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Decrypts data that was protected by Encrypt. The CryptoKey.purpose must be ENCRYPT_DECRYPT.</td>
</tr>
<tr>
    <td><a href="#encrypt"><CopyableCode code="encrypt" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-keyRingsId"><code>keyRingsId</code></a>, <a href="#parameter-cryptoKeysId"><code>cryptoKeysId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Encrypts data, so that it can only be recovered by a call to Decrypt. The CryptoKey.purpose must be ENCRYPT_DECRYPT.</td>
</tr>
<tr>
    <td><a href="#update_primary_version"><CopyableCode code="update_primary_version" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-keyRingsId"><code>keyRingsId</code></a>, <a href="#parameter-cryptoKeysId"><code>cryptoKeysId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Update the version of a CryptoKey that will be used in Encrypt. Returns an error if called on a key whose purpose is not ENCRYPT_DECRYPT.</td>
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
<tr id="parameter-cryptoKeysId">
    <td><CopyableCode code="cryptoKeysId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-crypto_keys_id">
    <td><CopyableCode code="crypto_keys_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cryptoKeysId)</td>
</tr>
<tr id="parameter-keyRingsId">
    <td><CopyableCode code="keyRingsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-key_rings_id">
    <td><CopyableCode code="key_rings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: keyRingsId)</td>
</tr>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-crypto_key_id">
    <td><CopyableCode code="crypto_key_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cryptoKeyId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-skip_initial_version_creation">
    <td><CopyableCode code="skip_initial_version_creation" /></td>
    <td><code>boolean</code></td>
    <td> (wire: skipInitialVersionCreation)</td>
</tr>
<tr id="parameter-trusted_wrapping_enabled">
    <td><CopyableCode code="trusted_wrapping_enabled" /></td>
    <td><code>boolean</code></td>
    <td> (wire: trustedWrappingEnabled)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-version_view">
    <td><CopyableCode code="version_view" /></td>
    <td><code>string</code></td>
    <td> (wire: versionView)</td>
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

Returns metadata for a given CryptoKey, as well as its primary CryptoKeyVersion.

```sql
SELECT
name,
createTime,
cryptoKeyBackend,
destroyScheduledDuration,
importOnly,
keyAccessJustificationsPolicy,
labels,
nextRotationTime,
primary,
purpose,
rotationPeriod,
versionTemplate
FROM google.cloudkms.crypto_keys
WHERE locations_id = '{{ locations_id }}' -- required
AND key_rings_id = '{{ key_rings_id }}' -- required
AND crypto_keys_id = '{{ crypto_keys_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists CryptoKeys.

```sql
SELECT
name,
createTime,
cryptoKeyBackend,
destroyScheduledDuration,
importOnly,
keyAccessJustificationsPolicy,
labels,
nextRotationTime,
primary,
purpose,
rotationPeriod,
versionTemplate
FROM google.cloudkms.crypto_keys
WHERE locations_id = '{{ locations_id }}' -- required
AND key_rings_id = '{{ key_rings_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND version_view = '{{ version_view }}'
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

Create a new CryptoKey within a KeyRing. CryptoKey.purpose and CryptoKey.version_template.algorithm are required.

```sql
INSERT INTO google.cloudkms.crypto_keys (
data__cryptoKeyBackend,
data__destroyScheduledDuration,
data__importOnly,
data__keyAccessJustificationsPolicy,
data__labels,
data__nextRotationTime,
data__purpose,
data__rotationPeriod,
data__versionTemplate,
locations_id,
key_rings_id,
projectsId,
crypto_key_id,
skip_initial_version_creation,
trusted_wrapping_enabled
)
SELECT 
'{{ cryptoKeyBackend }}',
'{{ destroyScheduledDuration }}',
{{ importOnly }},
'{{ keyAccessJustificationsPolicy }}',
'{{ labels }}',
'{{ nextRotationTime }}',
'{{ purpose }}',
'{{ rotationPeriod }}',
'{{ versionTemplate }}',
'{{ locations_id }}',
'{{ key_rings_id }}',
'{{ projectsId }}',
'{{ crypto_key_id }}',
'{{ skip_initial_version_creation }}',
'{{ trusted_wrapping_enabled }}'
RETURNING
name,
createTime,
cryptoKeyBackend,
destroyScheduledDuration,
importOnly,
keyAccessJustificationsPolicy,
labels,
nextRotationTime,
primary,
purpose,
rotationPeriod,
versionTemplate
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: crypto_keys
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the crypto_keys resource.
    - name: key_rings_id
      value: "{{ key_rings_id }}"
      description: Required parameter for the crypto_keys resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the crypto_keys resource.
    - name: cryptoKeyBackend
      value: "{{ cryptoKeyBackend }}"
      description: |
        Immutable. The resource name of the backend environment where the key material for all CryptoKeyVersions associated with this CryptoKey reside and where all related cryptographic operations are performed. Only applicable if CryptoKeyVersions have a ProtectionLevel of EXTERNAL_VPC, with the resource name in the format \`projects/*/locations/*/ekmConnections/*\`. Only applicable if CryptoKeyVersions have a ProtectionLevel of HSM_SINGLE_TENANT, with the resource name in the format \`projects/*/locations/*/singleTenantHsmInstances/*\`. Note, this list is non-exhaustive and may apply to additional ProtectionLevels in the future.
    - name: destroyScheduledDuration
      value: "{{ destroyScheduledDuration }}"
      description: |
        Immutable. The period of time that versions of this key spend in the DESTROY_SCHEDULED state before transitioning to DESTROYED. If not specified at creation time, the default duration is 30 days.
    - name: importOnly
      value: {{ importOnly }}
      description: |
        Immutable. Whether this key may contain imported versions only.
    - name: keyAccessJustificationsPolicy
      description: |
        Optional. The policy used for Key Access Justifications Policy Enforcement. If this field is present and this key is enrolled in Key Access Justifications Policy Enforcement, the policy will be evaluated in encrypt, decrypt, and sign operations, and the operation will fail if rejected by the policy. The policy is defined by specifying zero or more allowed justification codes. https://cloud.google.com/assured-workloads/key-access-justifications/docs/justification-codes By default, this field is absent, and all justification codes are allowed. If the \`key_access_justifications_policy.allowed_access_reasons\` is empty (zero allowed justification code), all encrypt, decrypt, and sign operations will fail.
      value:
        allowedAccessReasons:
          - "{{ allowedAccessReasons }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels with user-defined metadata. For more information, see [Labeling Keys](https://cloud.google.com/kms/docs/labeling-keys).
    - name: nextRotationTime
      value: "{{ nextRotationTime }}"
      description: |
        At next_rotation_time, the Key Management Service will automatically: 1. Create a new version of this CryptoKey. 2. Mark the new version as primary. Key rotations performed manually via CreateCryptoKeyVersion and UpdateCryptoKeyPrimaryVersion do not affect next_rotation_time. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.
    - name: purpose
      value: "{{ purpose }}"
      description: |
        Immutable. The immutable purpose of this CryptoKey.
      valid_values: ['CRYPTO_KEY_PURPOSE_UNSPECIFIED', 'ENCRYPT_DECRYPT', 'ASYMMETRIC_SIGN', 'ASYMMETRIC_DECRYPT', 'RAW_ENCRYPT_DECRYPT', 'MAC', 'KEY_ENCAPSULATION', 'AES_WRAPPING']
    - name: rotationPeriod
      value: "{{ rotationPeriod }}"
      description: |
        next_rotation_time will be advanced by this period when the service automatically rotates a key. Must be at least 24 hours and at most 876,000 hours. If rotation_period is set, next_rotation_time must also be set. Keys with purpose ENCRYPT_DECRYPT support automatic rotation. For other keys, this field must be omitted.
    - name: versionTemplate
      description: |
        A template describing settings for new CryptoKeyVersion instances. The properties of new CryptoKeyVersion instances created by either CreateCryptoKeyVersion or auto-rotation are controlled by this template.
      value:
        algorithm: "{{ algorithm }}"
        protectionLevel: "{{ protectionLevel }}"
    - name: crypto_key_id
      value: "{{ crypto_key_id }}"
    - name: skip_initial_version_creation
      value: {{ skip_initial_version_creation }}
    - name: trusted_wrapping_enabled
      value: {{ trusted_wrapping_enabled }}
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

Update a CryptoKey.

```sql
UPDATE google.cloudkms.crypto_keys
SET 
data__cryptoKeyBackend = '{{ cryptoKeyBackend }}',
data__destroyScheduledDuration = '{{ destroyScheduledDuration }}',
data__importOnly = {{ importOnly }},
data__keyAccessJustificationsPolicy = '{{ keyAccessJustificationsPolicy }}',
data__labels = '{{ labels }}',
data__nextRotationTime = '{{ nextRotationTime }}',
data__purpose = '{{ purpose }}',
data__rotationPeriod = '{{ rotationPeriod }}',
data__versionTemplate = '{{ versionTemplate }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND key_rings_id = '{{ key_rings_id }}' --required
AND crypto_keys_id = '{{ crypto_keys_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
cryptoKeyBackend,
destroyScheduledDuration,
importOnly,
keyAccessJustificationsPolicy,
labels,
nextRotationTime,
primary,
purpose,
rotationPeriod,
versionTemplate;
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

Permanently deletes the given CryptoKey. All child CryptoKeyVersions must have been previously deleted using KeyManagementService.DeleteCryptoKeyVersion. The specified crypto key will be immediately and permanently deleted upon calling this method. This action cannot be undone.

```sql
DELETE FROM google.cloudkms.crypto_keys
WHERE locations_id = '{{ locations_id }}' --required
AND key_rings_id = '{{ key_rings_id }}' --required
AND crypto_keys_id = '{{ crypto_keys_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="decrypt"
    values={[
        { label: 'decrypt', value: 'decrypt' },
        { label: 'encrypt', value: 'encrypt' },
        { label: 'update_primary_version', value: 'update_primary_version' }
    ]}
>
<TabItem value="decrypt">

Decrypts data that was protected by Encrypt. The CryptoKey.purpose must be ENCRYPT_DECRYPT.

```sql
EXEC google.cloudkms.crypto_keys.decrypt 
@locationsId='{{ locationsId }}' --required, 
@keyRingsId='{{ keyRingsId }}' --required, 
@cryptoKeysId='{{ cryptoKeysId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"additionalAuthenticatedData": "{{ additionalAuthenticatedData }}", 
"additionalAuthenticatedDataCrc32c": "{{ additionalAuthenticatedDataCrc32c }}", 
"ciphertext": "{{ ciphertext }}", 
"ciphertextCrc32c": "{{ ciphertextCrc32c }}"
}'
;
```
</TabItem>
<TabItem value="encrypt">

Encrypts data, so that it can only be recovered by a call to Decrypt. The CryptoKey.purpose must be ENCRYPT_DECRYPT.

```sql
EXEC google.cloudkms.crypto_keys.encrypt 
@locationsId='{{ locationsId }}' --required, 
@keyRingsId='{{ keyRingsId }}' --required, 
@cryptoKeysId='{{ cryptoKeysId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"additionalAuthenticatedData": "{{ additionalAuthenticatedData }}", 
"additionalAuthenticatedDataCrc32c": "{{ additionalAuthenticatedDataCrc32c }}", 
"plaintext": "{{ plaintext }}", 
"plaintextCrc32c": "{{ plaintextCrc32c }}"
}'
;
```
</TabItem>
<TabItem value="update_primary_version">

Update the version of a CryptoKey that will be used in Encrypt. Returns an error if called on a key whose purpose is not ENCRYPT_DECRYPT.

```sql
EXEC google.cloudkms.crypto_keys.update_primary_version 
@locationsId='{{ locationsId }}' --required, 
@keyRingsId='{{ keyRingsId }}' --required, 
@cryptoKeysId='{{ cryptoKeysId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"cryptoKeyVersionId": "{{ cryptoKeyVersionId }}"
}'
;
```
</TabItem>
</Tabs>
